---
name: reviewing-a-change
description: Use when a change is ready and before its pull request merges or goes out, in any repo, whether or not it came from a plan. Two fresh reviewers, one Claude and one OpenAI, look for ways the change is wrong and then check it against its plan, and everything they find is settled.
---

# Reviewing a Change

The session that owns the change runs this, not a worker it started. The reviewers start from the code and what the pull request says about it, because that is all an outside reviewer gets.

## What gets it

Every change to how something works. Skills and other instructions agents follow count. Changes to documents only and automatic version bumps don't.

## 1. Make the case folder

Put it outside the repo: in the run directory when **executing-plans** made one, otherwise in `${XDG_STATE_HOME:-$HOME/.local/state}/reviews/<repo>/<branch>/`.

- `case/change.diff`: `git -C <wt> diff <base>...HEAD`, where `<base>` is the branch the pull request targets, just fetched: `origin/main`, or `upstream/main` from a fork
- `case/commits.txt`: `git -C <wt> log --reverse <base>..HEAD`
- `case/description.md`: the pull request's title and body, written now if it isn't open yet. Say in it what you know is missing or untested.
- `plan/`, only when there is a plan: copies of the plan, its spec and the builder's report. Nothing from here goes in `case/`.

Make a separate checkout at the exact commit, as the way of working's Git says. When the review is settled, remove it and its review branch, which holds no commits of its own.

## 2. Start both reviewers

Dispatch two `reviewer` subagents at once, one on a Claude model and one on an OpenAI model. In pi, **pi-subagent-dispatch** says how to pick them. Don't tell either about the other. Give each this prompt, with the paths filled in, and without the plan folder line and part two when there is no plan:

```
Review a change that has not been merged or sent.
Case folder: <path>/case (change.diff, commits.txt, description.md)
Checkout with the change applied: <path>
Plan folder: <path>/plan. Don't open it until part one is written.
Timebox: 30 minutes.

PART ONE: How could this be wrong?
Look for ways the change is wrong; don't just confirm that it works. Read the code around it, not only the diff. Treat each claim in the description as something to check. If it admits a gap, work out how much that gap matters.
List what you find, most serious first. For each:
- what goes wrong
- an example of it happening
- the file and line that cause it
- the smallest fix
- "Fix before sending" or "Worth considering"
Leave out style and anything you couldn't trace. If nothing is wrong, say so. At most 600 words.
Write part one out in full before you go on, and don't change it afterwards.

PART TWO: Does it match the plan?
Now open the plan folder. Give a verdict on each requirement and each Review Focus or Checks line: met, not met, or can't tell from the code, with the file and line. Say whether you agree with each `Ruling:` line in the report.

Return every part you wrote, in full.
```

## 3. Settle one list

Put these in one list, in the builder's report or beside the case folder:

- every finding from both reviewers, and each part two line that isn't met or that they couldn't tell
- every gap the builder knew about
- every test result that was a surprise, even one you have since explained

Check and sort each line with **receiving-code-review**, then settle it one of three ways:

- **Fixed.**
- **Stated** in the pull request's description.
- **Left out**, with the reason. A follow-up counts as left out.

**An outside project** is one whose maintainers are outside the user's own teams. There, **receiving-code-review** has a wider bar for what is fixed or stated, and whatever the user reads before the pull request goes out opens with the whole list. Everywhere else, show the user only the lines still open.

The pull request says which reviews ran, and names each "Fix before sending" that was left out, with the reason. The sign-off, when there is one, says which reviews ran.

## When one can't run

If Claude or OpenAI can't run (its usage ran out, its sign-in expired), the other does both reviews, each in a fresh subagent. Never wait for it to come back. The first time in a session, tell the user in one line in the terminal which one is out and why.

In Claude Code, subagents run on Claude only, so both reviewers are Claude. Say so in the pull request, not in the terminal.
