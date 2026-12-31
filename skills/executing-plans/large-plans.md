# Large plans and several plans

Read this when executing-plans' "Choose who implements" picks large-plan mode, or when more than one approved plan is ready to build. The worker instructions, the final review and the finish stay in `SKILL.md`.

## Large-plan mode: a fresh worker per task

Dispatch one fresh `worker` per task, in order, never in parallel within one plan (its tasks share the worktree). No context builds up across tasks, and there is no reviewer model per task.

1. **Brief.** Copy the task's full text into `<run-dir>/task-<N>-brief.md`, with the plan's Global Constraints and the Interfaces it consumes from earlier tasks. The worker reads that file, not the whole plan. Don't paste earlier tasks' history into the dispatch.
2. **Dispatch** with the brief path, the spec path, the worktree, the report path `<run-dir>/task-<N>-report.md`, and the worker instructions in `SKILL.md`'s "Run it: worker" (the scope stop applies to the task's share of the plan).
3. **Check it yourself.** When the worker returns, run the task's own check commands from the plan in the worktree and read their exit codes (the way of working, "Verifying"); a worker's "tests pass" is not the check. Only when every check passes, append the task line to `<run-dir>/report.md`: `Task <N>: complete (commits <base7>..<head7>, checks: <command> → exit <code>)`, and under it the `Ruling:` lines, known gaps and surprising results from the task's own report, which the final review reads. A task with a failing check gets no line, so a resume picks it up again.
4. **A check fails:** re-dispatch a worker on that task with the failing command and its output. After two re-dispatches on the same task still fail its checks, stop and bring it to the user (the way of working's Scope, "Stop when it grows").

After compaction, trust `report.md` and `git log`: resume at the first task without a line.

## Several approved plans

- When more than one plan is approved and ready to build, and their builds don't share a worktree, start them at the same time. Each plan gets its own worktree, its own worker (or large-plan mode), its own run directory, its own report and its own final review, and ends with its own PR and release.
- Two plans that would change the same worktree or branch build one after the other, the earlier first.
- In diazo, post each plan's tasks `building` as they start: several plans may show as building at once.
- The main session keeps coordinating and runs no task commands itself, as with one plan. When a plan's worker returns, check it and start that plan's review without waiting for the other plans.
