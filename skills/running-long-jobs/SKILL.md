---
name: running-long-jobs
description: Use before running any command likely to take more than a minute that only needs to finish (a deploy, build, test suite, benchmark, migration, data load), or before waiting on a pull request's checks, a workflow run or a deploy. Runs the command in a named tmux window the user can watch, checks it from a log file, is woken when it ends, and closes the window when done.
---

# Running long jobs in a tmux window

A command that only needs to finish runs in its own window in your tmux session. The user sees it in the status bar and can watch it live; you spend no turns watching it. Work that needs judgment while it runs (implementing, reviewing, investigating) belongs in a subagent instead.

If `$TMUX` is empty you are not in tmux and the user cannot see a window: run the command in a subagent instead.

## Start it

Name the window for the job in a few words (`cdk-deploy`, `api-tests`, `load-orders`). The log is named after the job, `${TMPDIR:-/tmp}/job-<name>.log`. Start the window without taking focus, and keep the window id it prints:

```sh
tmux new-window -d -P -F '#{window_id}' -n api-tests -c "$PWD" \
  '{ just test; echo "exit=$?"; } 2>&1 | tee '"${TMPDIR:-/tmp}/job-api-tests.log"'; exec zsh'
```

- `-d` leaves the user where they are; `-P -F '#{window_id}'` prints the id (like `@12`) you close it by later.
- The log path sits outside the single quotes, so your shell expands it and the window writes the file you read.
- `tee` shows the output in the window and keeps it in the log you read.
- The last line of the log is `exit=N`: that is the verdict, not your reading of the output.
- `exec zsh` keeps the window open after the command ends, so the output stays scrollable.

Tell the user the window name and what it runs, in one line.

## Check on it

- Done yet: `grep '^exit=' "${TMPDIR:-/tmp}/job-api-tests.log"`.
- Progress or the failure: `tail -n 40 "${TMPDIR:-/tmp}/job-api-tests.log"`.
- Not done: start a command that exits when the log gets its exit line, so you are woken the moment the job ends. Never sleep or loop inside a tool call you wait on (the way of working's Running work):

  ```sh
  until grep -q '^exit=' "${TMPDIR:-/tmp}/job-api-tests.log"; do sleep 5; done; tail -n 20 "${TMPDIR:-/tmp}/job-api-tests.log"
  ```

  - In pi, hand that command to `wake_when_done`, which wakes the session with its exit code and last lines.
  - In Claude Code, run it with the Bash tool's `run_in_background` set. Claude Code runs it as a background task and tells the session when it exits; read its output then.

## Waiting on anything else

The same goes for any wait a command can do: start the command the same way (in pi, `wake_when_done`; in Claude Code, a `run_in_background` Bash command), and set a timer only when no command can wait for the thing (a wait on a person).

| What you wait on | The command |
|---|---|
| A pull request's checks or merge | `gh run watch <run> --exit-status` on its CI run, the id from `gh run list --branch <branch> --workflow ci --limit 1 --json databaseId --jq '.[0].databaseId'` (empty for a few seconds after a push, until GitHub starts the run); then read the pull request once, since auto-merge follows within seconds |
| A release or any other GitHub workflow run | `gh run watch <run> --exit-status` |
| An AWS deploy | `aws cloudformation wait stack-update-complete --stack-name <name>` (or its create or delete form) |
| A long local test run | the test command itself |

Use `gh run watch` on every machine: `gh event listen` is a GitHub preview that billet's app sign-in is refused. Subagents, diazo, muster, galley and imprint already wake you; they need nothing.

## Clean up

Once you have read the exit line and reported the result, close the window and remove the log:

```sh
tmux kill-window -t @12; rm -f "${TMPDIR:-/tmp}/job-api-tests.log"
```

Leave the window open only if it failed and the user is likely to look at it, and say so.
