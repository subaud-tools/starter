---
name: writing-plans
description: Use when you have an approved spec or requirements for a multi-step task, before touching code. Writes an implementation plan stating the correct change for the ask, kept as small as correctness allows, and what it leaves out, with tasks only as fine as one implementer needs, then hands off to executing-plans.
---

# Writing Plans

Adapted from obra/superpowers (MIT) at 8ca22db; its license is in the subaud starter repo at LICENSES/superpowers.

## Overview

Write implementation plans for an engineer who has not seen this codebase or this spec. Assume they write idiomatic code in the project's language once they know the exact interface and the exact test, and that they will make a reasonable choice wherever the plan leaves one open. What they cannot know is what you decided: which files, which names and signatures, which values from the spec, which tests prove each task. Document those. DRY. YAGNI. TDD.

The plan is usually executed by one `worker` subagent reading the whole plan as its brief (or, for a large plan, a fresh worker per task reading only its task), so write it as that brief: self-contained, exact values verbatim, the commands that verify it, and the commit message.

**Announce at start:** "I'm using the writing-plans skill to create the implementation plan."

**Where the plan goes:**
- When the spec came from diazo: one plan per file, `plans/<n>-<topic>.md` in the planning folder, declared with `diazo_update` `plans` and printed with `diazo_print_plan`; a large spec gets several plans, declared as soon as you can see them, each waiting only on a real dependency (a pilot's fan-out waits on the pilot alone), as diazo's `spec-and-plans.md` says.
- Otherwise, by default: `docs/plans/YYYY-MM-DD-<feature>.md` in the repo, committed on the work branch.
- If `gh repo view --json visibility --jq .visibility` prints `PUBLIC`, ask the user which private repo keeps plans for it, and write it there at `docs/<repo>/plans/YYYY-MM-DD-<feature>.md`. Never commit it in the public repo.

## Scope It First

Before tasks, write down the correct change for the ask and what it leaves out, as the way of working's Scope says ("Scope it first", "Build for what has happened"). Anything that hasn't happened in real use goes in a "Follow-ups" list of one line each, not in a task. If the plan comes out much bigger than the spec implied, show the user the list with what you'd drop before writing tasks.

## Sizing to the Risk

Every plan states its Risk and Cost before any task, as the way of working's Scope says. In a plan, the Cost line also names any gate or constraint the spec didn't have.

The Risk line sets the gates:

- **Reversible local work** (moving or renaming folders, local config under git, anything a move back or a revert undoes): do it, check once, show the user. No Go per step and no pilot stage: the first real batch is the test.
- **Deleting something that exists only on this machine:** one list naming every item, one Go, then delete and check once.
- **Shared or external** (deploys, merges, publishes, other people's systems): the usual gates.

A one-time local job uses the commands directly (`mv`, `git worktree move`, `git worktree repair`, a short loop over a list): no preview/apply/verify program, fixture suite or disposable proof unless something real failed first. A check looks at each item in its new state (`git -C <path> status` exits 0, the link resolves, the session reopens), never at the live machine against an earlier snapshot. A run records each check as one line in its report, not as snapshot files.

## Scope Check

If the spec covers multiple independent subsystems, it should have been broken into sub-project specs during brainstorming. If it wasn't, suggest breaking this into separate plans, one per subsystem. Each plan should produce working, testable software on its own.

## File Structure

Before defining tasks, map out which files will be created or modified and what each one is responsible for. This is where decomposition decisions get locked in.

- Design units with clear boundaries and well-defined interfaces. Each file should have one clear responsibility.
- You reason best about code you can hold in context at once, and your edits are more reliable when files are focused. Prefer smaller, focused files over large ones that do too much.
- Files that change together should live together. Split by responsibility, not by technical layer.
- In existing codebases, follow established patterns. If the codebase uses large files, don't unilaterally restructure, but if a file you're modifying has grown unwieldy, including a split in the plan is reasonable.

## Task Right-Sizing

Keep tasks only as fine as a single implementer needs to work through the plan in order. There is no reviewer per task, so don't split for review gates: fold setup, configuration, scaffolding, and documentation steps into the task whose deliverable needs them. Split where a task produces something a later task consumes, or where a test cycle naturally ends. A small plan may be one task.

Each task carries its own check commands: the test command (and any build or lint command) that proves the task, with the result that means it passed. In **executing-plans**' large-plan mode, the main session runs exactly those commands between tasks and reads their exit codes, so a task's checks must run on their own from the worktree.

## Step Granularity

**Each step is one action with a checkable result:**
- "Write the failing test": step
- "Run it to make sure it fails": step
- "Implement the minimal code to make the test pass": step
- "Run the tests and make sure they pass": step
- "Commit": step

## In a diazo folder

When a diazo folder is open, the plan's file follows the shape `diazo_print_plan` checks, which diazo's `spec-and-plans.md` gives, not `plan-template.md`. A diazo plan has no Review Focus section.

Sizing to the Risk and the Scope rules above still apply.

## Plan Document Header

Before writing the header of a plan outside diazo, read `plan-template.md` beside this skill: the header every plan MUST start with, and the structure of each task.

## What a Step Contains

A step is done when the implementer can write exactly one reasonable thing from it. That is the whole requirement: unambiguous, not complete. Each kind of step carries what makes it unambiguous and nothing more:

- **A test step:** the test's name and its assertions, as code, with the spec's exact values in them.
- **A code step:** the exact signature (name, parameters, return type), the file it lives in, and the specific values the spec pins. The implementer writes the body. A body appears only for an algorithm the signature and tests do not determine, or for exact copy the spec fixes.
- **A verification step:** the command to run and the output that means it passed.
- **A reference to another task:** that task's Interfaces block says what to use; the plan does not repeat that task's code.

A plan is the set of decisions the implementer cannot make alone. A plan longer than the code it describes has written the code instead. Lines that decide nothing ("TBD", "handle edge cases", "add appropriate validation", "write tests for the above", a type or function no task defines) are the opposite failure, and the self-review catches both.

## Self-Review

After writing the complete plan, look at the spec with fresh eyes and check the plan against it. This is a checklist you run yourself, not a subagent dispatch.

**1. Spec coverage:** Skim each section/requirement in the spec. Can you point to a task that implements it? List any gaps.

**2. Step scan:** Every step must let the implementer write exactly one reasonable thing, and no step may carry more than that: a line that decides nothing is a gap, a function body the signature and tests already determine is a transcript. Fix both.

**3. Type consistency:** Do the types, method signatures, and property names you used in later tasks match what you defined in earlier tasks? A function called `clearLayers()` in Task 3 but `clearFullLayers()` in Task 7 is a bug.

**4. Review Focus:** For each input class or failure mode the spec implies, is there a task whose tests exercise it? The uncovered ones most likely to bite a person go in Review Focus, each with its test added to the owning task. An empty section means you checked and found none, not that you skipped the check. In a diazo folder there is no Review Focus section: add each test to the owning task's Checks line.

**5. Proportion and scope:** Compare the plan's length to the spec's, and the Scope line to what the tasks actually build. A plan several times longer than the spec is a transcript of the program, not a plan: replace bodies with signatures, test names and assertions. Anything in a task that hasn't happened in real use moves to Follow-ups.

Fix issues inline; no need to re-review. If you find a spec requirement with no task, add the task.

## Execution Handoff

For a plan in a diazo folder, after saving and self-reviewing it, print its tasks with `diazo_print_plan` (each task's id, heading, what it does, what it pulls in and the decisions it serves); the user keeps or drops each task and approves the plan on the page, as the diazo skill describes. That replaces the conversation review and the Markdown-editor read below.

For any other plan, after saving and self-reviewing it, review it with the user in the conversation: the Scope line and the Follow-ups list first, then the tasks a few at a time, changing the file as you agree. When it is agreed, open the plain file in the user's Markdown editor (`open <path>`) for a last read. Don't use galley for plans: it is for prose meant for people.

Wait for the user's approval. If the user requests changes, make them and re-run the self-review. Once the user approves, use **executing-plans**. It is the only execution path.
