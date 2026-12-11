# How our skills are written

The skills under `skills/` are one set: each follows this standard, and `python .github/check.py skills` checks the parts a script can. This file isn't linked onto machines.

- **Description.** The frontmatter `description` starts with `Use when…`, naming the situations that call for the skill, then one sentence on what it does. The frontmatter `name` matches the skill's folder.
- **Size.** A `SKILL.md` is at most 10,000 bytes. Detail goes in files beside it, and the skill names each one at the step that needs it ("read `plan-template.md` before writing the header").
- **One place for each rule.** A rule (what to do or never do, everywhere) lives in way-of-working.md. A procedure (the steps for one kind of task) lives in its skill. A skill points to a rule by its section in the way of working ("the way of working's Scope") and never restates it. The way of working never restates a procedure.
- **Pointing, not repeating.** A skill that hands off to another names it in bold (**executing-plans**) and doesn't repeat its steps.
- **Harnesses.** A skill linked into both harnesses names no tool only one harness has unless it says which harness ("in pi, `wake_when_done`; in Claude Code, …"). A skill that is about one harness only is linked into that harness only.
- **Attribution.** The six adapted from superpowers keep their one line, `Adapted from obra/superpowers (MIT) at 8ca22db; its license is in the subaud starter repo at LICENSES/superpowers.`, and `LICENSES/superpowers` stays.

The `skills` check, for each folder under `skills/`:

- `SKILL.md` exists, its `name` equals the folder, and its `description` starts with `Use when`.
- `SKILL.md` is at most 10,000 bytes.
- `kempt.toml` links the folder into both `~/.claude/skills/<name>` and `~/.pi/agent/skills/<name>`. The skills in check.py's `PI_ONLY` (pi-subagent-dispatch) are linked into pi only.
- way-of-working.md's `## Which skill` section names the skill in bold.
- The six in check.py's `ADAPTED` carry the attribution line.

"One place for each rule" can't be checked by a script. It's checked when a skill is rewritten, and in the final review of the change.
