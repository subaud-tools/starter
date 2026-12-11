# The architectural path in depth

Read this at the architectural checklist's first step, in brainstorming's `SKILL.md`. It holds what decides the content of diazo's cards and spec: how approaches are explored, what the spec covers, how the design is broken into units, and what happens after the design. On the architectural path the questions, approaches and design are diazo's cards and spec, posted as the diazo skill says; the rules below still decide what goes on them.

**Decomposing a large project:**

- If the project is too large for a single spec, help the user decompose it into sub-projects: what are the independent pieces, how do they relate, what order should they be built? Then brainstorm the first sub-project through the normal design flow. Each sub-project gets its own spec → plan → implementation cycle.

**Exploring approaches:**

Each approach follows the way of working's Scope. On each decision card, recommend the option that does the ask correctly while pulling in the least, and explain why, conversationally. If a smaller option leaves the ask only partly working, say so; don't recommend it.

**What the spec covers:**

- Architecture, components, data flow, error handling, testing
- **Risk and Cost**, before any guard: what a mistake would destroy and how it's undone, and how many Go steps and walkthrough steps the work will ask of the user, with any new program it writes. Every guard, gate or check names that risk or a time it happened in real use; anything else is a follow-up line. Gates follow writing-plans' "Sizing to the Risk".
- Scale each section to its complexity: a few sentences if straightforward, up to 200-300 words if nuanced

**Design for isolation and clarity:**

- Break the system into smaller units that each have one clear purpose, communicate through well-defined interfaces, and can be understood and tested independently
- For each unit, you should be able to answer: what does it do, how do you use it, and what does it depend on?
- Can someone understand what a unit does without reading its internals? Can you change the internals without breaking consumers? If not, the boundaries need work.
- Smaller, well-bounded units are also easier for you to work with: you reason better about code you can hold in context at once, and your edits are more reliable when files are focused. When a file grows large, that's often a signal that it's doing too much.

**Working in existing codebases:**

- Explore the current structure before proposing changes. Follow existing patterns.
- Where existing code has problems that affect the work (e.g., a file that's grown too large, unclear boundaries, tangled responsibilities), include targeted improvements as part of the design, the way a good developer improves code they're working in.
- Don't propose unrelated refactoring. Stay focused on what serves the current goal.

## After the Design

**Where the spec goes:**

- `spec.md` in diazo's working folder. diazo publishes it to the workspace's home repo (the diazo skill's `home_repo` and `home_path`); commit none of it yourself.

**Spec Self-Review:**
After writing `spec.md` and before printing it, look at it with fresh eyes:

1. **Placeholder scan:** Any "TBD", "TODO", incomplete sections, or vague requirements? Fix them.
2. **Internal consistency:** Do any sections contradict each other? Does the architecture match the feature descriptions?
3. **Scope check:** Is this focused enough for a single implementation plan, or does it need decomposition? Does it carry anything that hasn't happened in real use? Move that to a follow-up line.
4. **Ambiguity check:** Could any requirement be interpreted two different ways? If so, pick one and make it explicit.
5. **Proportion check:** Does every guard name the Risk line or a real case? Does the spec ask for a program, a pilot stage or a snapshot comparison for work a move back or a revert undoes? Cut them (writing-plans, "Sizing to the Risk").

Fix any issues inline. No need to re-review: just fix and move on. No reviewer subagent for the spec; the user is its reviewer.

**The user's review:**
The user reviews the printed spec on diazo's page, where a change is a reopened decision, settled and printed again (the diazo skill says how). Only proceed once the user approves it there. Don't use galley for specs: it is for prose meant for people.

**Implementation:**

- Invoke the writing-plans skill to create the implementation plan
- Do NOT invoke any other skill. writing-plans is the next step.
