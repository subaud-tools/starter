# Excuses and an example run

Read this before dispatching the first worker of a run: the excuses that skip a step of executing-plans, and one run from start to finish.

## Common Rationalizations

| Excuse | Reality |
|--------|---------|
| "The plan's code is right, skip watching the test fail" | A test you never saw fail proves nothing. It is one step. Run it. |
| "The plan is wrong here, I'll just do the right thing" | Do the right thing and record the ruling. Unrecorded deviation is a decision made in secret. |
| "Let me check in before the next task" | Only the stops `SKILL.md` lists stop you. |
| "The worker said the task's tests pass" | In large-plan mode you run the task's check commands and read the exit code yourself. |
| "It's only a bit past the plan, I'll finish it" | Files or features the plan doesn't name are the stop. Bring the user what was added. |
| "I read the diff carefully; the final review is redundant" | Same author, same blind spots. The two reviewers are the only fresh context this run buys. |
| "Tests should pass, the change was trivial" | "Should" is not evidence. The report needs the command and its output. |
| "The reviewer said Worth considering, so it can wait" | Grade what the person gets. Re-grade, then sort. |
| "The reviewer found more, so review again" | The review is finished when the approved behavior works and nothing regressed. New findings get sorted like the rest. |
| "The fix is obvious, no need to see it fail first" | Seeing it fail, in a test or in one run of the case where **receiving-code-review** gives it no test, is the only proof the finding was real and is now gone. |
| "I'll fix the follow-ups too while I'm in there" | Every follow-up fixed is work the user did not ask for. Record them; the user decides. |

## Example Workflow

```
You: I'm using the executing-plans skill. The plan is 3 tasks, so I'm dispatching one worker.

[Canonical workspace resolved; worktree per the Git rules on feat/x, confirmed; BASE a1b2c3d]
[Run dir ~/.local/state/plans/2026-10-05-feat-x/]
[Dispatch worker (session model) with plan, spec, worktree, report path]
[Keep talking with the user while it runs]
[Worker returns DONE: commits d4e5f6a, b7c8d9e, c0d1e2f; 14/14 tests pass; one Ruling: install_hook → installHook (matches Task 1 Produces; cost if wrong: one rename)]
[git diff: only the files and features the plan names: within scope]
[Write the PR's description and make the case folder; dispatch two reviewers at once, one Claude and one OpenAI]
Claude: one to fix before sending (progress interval hardcoded), one worth considering
OpenAI: the same interval finding, and another one worth considering
[Verify each: the hardcoded interval breaks the configured value the user approved → fix; the other two → follow-ups]
[Fix inline, with no test, as no one hit it: the configured interval ignored before, used after; tests run 14/14; commit. Approved behavior works: review finished]
[Push; gh pr create --body-file, saying which reviews ran; enable auto-merge]
[The merge response says merged and main's checks pass on that commit: done]

Scope: within the plan.
Rulings I made:
- Task 2: install_hook → installHook (plan typo; cost if wrong: one rename)
Follow-ups:
- README lacks a usage example
- recovery.js could split verify/repair into two files
```
