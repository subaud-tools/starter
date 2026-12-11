# Running a plan inline

Read this when executing-plans' "Choose who implements" picks inline: the plan is a single small task. Setup, the final review and the finish stay in `SKILL.md`.

## Run it inline

Work the plan's steps in order under **test-driven-development**, as `SKILL.md`'s worker instructions say. Every step that runs a command has an `Expected:` line: run it, read the output, compare. Three outcomes:

- **Matches.** Next step.
- **The code is wrong.** Find the cause; never patch the symptom to make the step's output match (the way of working's Verifying says when to stop and bring it to the user).
- **The plan is wrong** (a step contradicts the spec, an interface from an earlier task doesn't match, a command that cannot work). Rule on the change that correctly satisfies the spec, keeping it small, record the ruling in the report, and continue.

After each task, append one line to the report: `Task <N>: complete (commits <base7>..<head7>, tests: <command> → <result>)`, in the same tool call as the commit. Conversation memory does not survive compaction: after compaction, trust the report and `git log` over recollection, and resume at the first task without a line.

Redirect long test output to a file in the run directory and read its tail.
