---
name: executing-plans
description: Use when the user has approved a plan from writing-plans, or any written plan, and it is time to implement it. Executes it by dispatching one worker subagent for the whole plan, a fresh worker per task for a large plan, or working inline when the plan is small, then ends with a final review by a reviewer from the other provider family whose findings are handled per receiving-code-review.
---

# Executing Plans

Adapted from obra/superpowers (MIT) at 8ca22db; its license is in the subaud starter repo at LICENSES/superpowers.

Execute the whole plan without a reviewer per task. At the end, a reviewer from the other provider family reviews the whole change with fresh context, and its findings are handled with **receiving-code-review**: the run is finished when the approved behavior works and nothing regressed.

**Core principle:** The plan already did the thinking. Execute it exactly, prove each step with a test you watched fail and then pass, and leave a record that survives forgetting.

**Continuous execution:** Do not pause to check in with the user between tasks; keep going as the way of working's Running work says.

**Rulings, not stalls.** Ordinary conflicts, ambiguities and small plan defects: decide them. The spec is the binding authority, the plan is its argument, and judgment settles what neither answers. Record every decision in the report as `Ruling: <what was decided> — <why> — <what it costs if wrong>`, and keep going: an unrecorded deviation is a decision made in secret.

Stop and bring it to the user for: deleting something that exists only on this machine (one list, one Go, per writing-plans' "Sizing to the Risk"); a security-sensitive action; a side effect outside the worktree that the way of working says to ask about first (a merge, a publish); a genuine design choice between correct approaches that is the user's to make; a finding that makes the accepted plan wrong; and the work going past the plan's scope, or fixes that keep surfacing new problems (the way of working's Scope, "Stop when it grows": bring the user what was added and why).

## Choose who implements

- **One `worker` subagent for the whole plan (default).** The main session coordinates: it holds the plan, the diazo page and the conversation with the user, and runs no task commands itself beyond small reads and each task's check commands, so a long run rarely compacts. The worker returns a short result: what changed, and each check with its exit code. Where the agent is pi, pick the model with **pi-subagent-dispatch** (`worker` inherits the session model; routine work may run on Sonnet on the same provider). In Claude Code, dispatch `worker` with the Agent tool: with no model it runs on the session's; routine work may pass `sonnet`.
- **Inline, in this session,** only when the plan is a single small task. Read `inline.md` beside this skill before choosing it.
- **Large-plan mode: a fresh `worker` per task,** when the plan has many independent tasks and one worker would carry too much context through them. Read `large-plans.md` beside this skill before choosing it; it also covers building several approved plans at once.

Tasks build their tests with **test-driven-development**: one failing test per behavior the plan asks for, watched failing, then passing.

## Setup

1. Resolve the canonical clone and workspace from its workspace instructions, then create and confirm the worktree and branch under the way of working's Git rules before naming a worker's worktree. Never implement on `main` without the user's explicit consent.
2. Read the plan once, note its Scope line, Global Constraints and Review Focus (for a diazo plan, its Summary and every task's Checks line). If the plan names a Spec, read that too: conflicts inside the plan resolve against it. A plan with no reachable spec gets a report note saying so; rulings made without one are provisional.
3. Record the base commit: `BASE=$(git -C <wt> rev-parse HEAD)`; the commands below use `$BASE`.
4. Pick a run directory outside the repo: `${XDG_STATE_HOME:-$HOME/.local/state}/plans/<plan-basename>/`. The report (`report.md`), the review package and long test output live there, never in the repo.
5. In a diazo folder, post each task and close the build as diazo's `build.md` says.

## Run it: worker

Before the first dispatch of a run, read `examples.md` beside this skill: the excuses that skip a step, and one run from start to finish.

Dispatch one `worker` with a short prompt naming: the plan file as its brief, the spec path, the worktree path (it works and commits only there), the report path, and these instructions:

- Work the plan's tasks in order under **test-driven-development**: write the test, watch it fail, implement, watch it pass, and compare every `Expected:` line against real output.
- Commit as the plan's commit steps say.
- Put every deviation from the plan in the report as a `Ruling:` line, and one line per finished task with its commits and test result.
- Stop and return `BLOCKED` if the work needs files or features the plan doesn't name, saying what and why.
- To wait on its own pull request's checks or a workflow run, run the waiting command directly (`gh run watch <run> --exit-status`) and read the result when it returns; never a `sleep` or a polling loop. A worker may wait inside a command this way; the main session never does.

While it runs, don't commit in that worktree. When it returns, read the report, and check that the diff (`git -C <wt> diff "$BASE"...HEAD`) stays within the plan's scope.

A `NEEDS_CONTEXT` return is a ruling for you to make with the spec as the authority (record it in the report and re-dispatch with the answer), unless it is a scope question: that goes to the user.

## The tripwire

Stop adding checks and bring the user the simplest plan that finishes the job, before any other work, when:

- the user questions the value of a check or a wait ("tedious", "phantom", "why are we doing this", "why are we parked"), or
- a plan reaches its third step asking the user to Go on the same kind of action: another Go to move, clean or verify the same set of things. Different gates in one plan, such as a merge then a deploy, don't count.

The simplest plan names what is left, the risk size it falls in (writing-plans, "Sizing to the Risk") and what it drops; the user picks it or keeps the current one. Never answer it with another gate.

## Other live sessions

When a run changes paths other sessions use, send one muster message to them saying what moves and when, and proceed unless one objects: silence means go. A session whose own folder moves is listed in the same Go; stop it, move the folder and reopen it yourself. Never pause sessions one by one waiting on replies, nor hand the user a click you can do yourself.

## Final Review

Build the package in the run directory:

```bash
{ git -C <wt> log --oneline "$BASE"..HEAD; git -C <wt> diff "$BASE"...HEAD; } > <run-dir>/review-package.diff
```

Every mode ends here. Dispatch a `reviewer` from the other provider family from the implementer, or the same family when the other can't run, as the way of working's Subagents says, noted in the PR and the report. Where the agent is pi, **pi-subagent-dispatch** names the models; in Claude Code, the Agent tool runs Claude models only, so a Claude implementer gets a same-family reviewer. Its three files are the plan (as the brief), the report, and the package. In the prompt, add the spec path, the plan's Review Focus section verbatim (for a diazo plan, its Summary and every task's Checks line; the reviewer checks each line deliberately), and a pointer to the report's `Ruling:` lines so it can weigh the calls made. It is the one fresh-context review the run buys; never skip it or swap in your own read of the diff.

Hand the findings to **receiving-code-review** and follow it: verify each against the code before acting, then sort it. The reviewer's severity labels are advice; grade a finding by what a reasonable person using this software gets if it ships. Its "Cannot verify from diff" list is yours too: each line becomes a ruling or a finding.

- **Shows the approved behavior failing in real use:** fix it. Re-dispatch the worker with these findings as its brief, or fix inline when they are small. Each fix is a test that reproduces the finding, watched failing, then passing, then the whole suite. Record each as `Final: fixed <finding> — <test name> RED→GREEN, suite <N>/<N>`.
- **Wrong:** push back with evidence, recorded as `Final: Ruling: <finding> — <why the code stands> — <cost if wrong>`.
- **Everything else** (style, hypothetical cases, things nobody has hit, improvements beyond the ask): the report as `Final: follow-up: <one-liner>` and your final message under "Follow-ups".

The review is finished when the approved behavior works and nothing regressed. A reviewer finding something new is not by itself a reason for another review; if you ask for a re-review, it looks at the fix commits, not the whole change again.

## Finish

Push the branch, open a PR with `gh pr create --body-file` and enable auto-merge, as the way of working's Git says (in visual/UX rounds, wait for the user to say the round is done).

Once the merge response says merged, remove this run's worktree and its local branch, as the way of working's Git says: `git -C <wt> status --porcelain` prints nothing, then `git worktree remove <wt>` and `git branch -d <branch>` (`-D` after a squash merge, since squashed commits never become ancestors). If the merge comes after this session ends, **cleaning-up-branches** finds it.

Your final message to the user carries, from the report: anything built beyond the plan's scope, every `Ruling:` line in order with its cost if wrong under "Rulings I made", and every follow-up under "Follow-ups". Both lists are exhaustive: your final message is the only place the decisions made on the user's behalf reach the user.
