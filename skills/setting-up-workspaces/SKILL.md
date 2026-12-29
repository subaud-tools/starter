---
name: setting-up-workspaces
description: Use when someone wants help setting up or organizing their workspaces ("Help me set up my workspaces", "organize my projects"), after a first setup or on a device whose workspaces grew by themselves. Finds the projects they have, asks a few questions, suggests a layout, sets it up after their yes and opens the first session. Moves, renames and deletes nothing unasked.
---

# Setting up workspaces

A workspace is a folder an agent works in: one project, or a few that belong together. At the end cast lists the person's workspaces, each has a short file that tells agents what it is, and they are at work in the first one.

They usually start in `~/subaud-start`. If this session runs somewhere else, go on here; it makes no difference to the steps.

## How to talk

- When they ask something, answer that first, then go on. "What is a workspace?" and "what is cast?" each get one sentence.
- One question at a time, with your recommendation. Wait for the answer.
- Plain words, short messages. Don't explain the tools unasked. Many who ask aren't developers: a commit is "saved in the project's history".
- They decide what belongs together. Don't sort by programming language or by who owns the repo.
- "I don't know yet" is an answer: leave that project out. It can be added any time.

## 1. Look

Change nothing. Read:

- `cast list --json | jq -c .workspaces` and `~/.config/cast/roots`: the workspaces there are. The whole list has every session too, and is long. `XDG_CONFIG_HOME`, when set, replaces `~/.config`.
- `ls ~`: only the names of the folders at the top.

Unless they have workspaces already, begin your first message with what one is, in about these words:

> A workspace is an ordinary folder that you have told your agent about. Say you have a folder with your bakery's website: once it is a workspace, you pick **bakery** from a list and your agent starts there, on that. I'll ask a few questions and suggest a layout. Nothing changes until you say yes.

Then ask where their projects are, naming the folders that look like it: "I see GitHub and work in your home folder. Are your projects in those, or somewhere else too?" Look only in what they name: macOS asks for permission when a program reads Desktop, Documents or Downloads.

In those folders, for each project: its name, whether it is a Git repo (`git -C <folder> log -1 --format=%cr` says when it was last worked on), and whether it has a `CLAUDE.md` or an `AGENTS.md`. Two levels down is enough. Don't open `.env` files or anything that looks like a key.

Note too which projects exist only on this device: a folder that isn't a Git repo, a repo with no remote, changes not committed, commits not pushed (`git log --branches --not --remotes --oneline`). It comes up in step 5.

Two clones of one repo are a common find: say so, and which one was worked on last.

Then you know which of these it is:

- **Workspaces already.** cast lists more than `subaud-start`. They are the start: suggest what to change about them, don't start over.
- **Projects, but loose.** Folders and repos side by side, or in several places. Most people. Go on with step 2.
- **Nothing here yet.** Ask what they want to work on first, and whether it exists somewhere, such as on GitHub. If it does, and `gh auth status` says they are signed in, `gh repo list --limit 30` shows what they have; they choose. If it is new, ask for a name and a sentence. That one project is the whole layout; go to step 3. Don't invent more.

A project need not be code or a Git repo: a folder of documents they work on with an agent is one too.

## 2. Ask

Show what you found as a short list, the most recently used first. Then ask, one at a time, and leave out what you can already see:

1. Which of these do you work on now? The rest stay as they are and aren't listed.
2. Do any of them belong together, such as a website and its API?
3. Is any of it for someone else, such as an employer or a client? That stays in workspaces of its own.
4. What is each one, in a sentence? Offer a sentence from its README to correct.

## 3. Suggest

One layout, as a table: the workspace, the folders in it, and what changes on the device. For example:

| Workspace | Folder | What changes |
|---|---|---|
| shop | ~/GitHub/shop, with website and api in it | the two repos move in there |
| notes | ~/notes | nothing moves |

How to choose:

- **Someone new, with loose projects:** start with the two or three they use now. The rest can follow another day.
- **Leave folders where they are** unless they ask to move one, or two projects belong together and lie apart. Then give both ways: move them into one folder, or keep two workspaces.
- One project alone is its own workspace. A folder with several repos that belong together is one workspace.
- A folder whose subfolders are all separate projects can go in as a whole, and each subfolder is then a workspace, new ones too. Only when they want all of them listed.
- The folder's name is the workspace's name. Short, and no two alike.
- A few workspaces are better than many.

Below the table, say what holds for each: it goes on cast's list, and gets a short note for agents if it has none.

Ask whether it is right. Change it until they say yes. Nothing in step 4 happens before that, and a yes covers what the table says, no more.

## 4. Set up

1. **New ones.** A new project is a folder with `git init` and a `.gitignore` that has `.env` in it, beside their other projects, or in `~/projects` when there are none. One from GitHub is `gh repo clone <owner>/<name> <folder>`.
2. **Move**, only what the table says. For each folder, first: `git status --short` is read out if it isn't empty, `git worktree list` shows only the folder itself, no session runs in it (`cast list --json | jq -r '.sessions[].dir'`), nothing has the new name already, and kempt doesn't read from it (`kempt layer list` and `kempt folder list` show the folders it uses). If one of these isn't so, say it and leave that folder where it is. Then `mv`. Say beforehand that earlier Claude Code conversations belong to the old path and don't come along.
3. **cast's list.** Copy `~/.config/cast/roots` to `roots.before-workspaces` beside it. Then add or change lines:
   - `workspace:~/notes`: this folder is a workspace.
   - `~/GitHub`: each folder in it is a workspace.

   To take one workspace off a list that has its whole parent folder, put a `workspace:` line for each one that stays in place of the parent's line, and say that new folders there no longer show up by themselves. Taking it off the list touches no folder.

   Leave every line they didn't talk about, and comments, as they are. The workspaces in `cast list --json` must then be exactly those of the table and those that were there and stay.
4. **What it is.** In a workspace with no `CLAUDE.md` and no `AGENTS.md`, write `CLAUDE.md`: the sentence from step 2, the repos in it with one line each, and how to run and test it if the project itself says so. Ten lines at most, nothing guessed. Claude Code and pi both read it. If there is one already, leave it. In a Git repo, say that the file is new and not committed; whether it goes in is up to them, above all in a repo they share.

Skills, servers and settings of their own for one workspace are kempt's, on its page under Configured. Mention it only if they ask for something that holds in one workspace alone.

## 5. Begin

Ask which one they want to start with and what they want to do there. Then `cast new <workspace>/<work> --json`, with a short name for the work, and their words in `--prompt` if they said what to do. Open it for them with the socket and pane it prints: `cast window --socket <socket> --pane <pane>`. Tell them that this window is where that work goes on, and that all their sessions are on cast's page, in the tab beside it.

If work they care about exists only on this device, name it now, the most important first, and ask whether it is backed up. If it isn't, offer to help: a backup of the device or a synced folder is as good as a private repo. A folder needn't be a Git repo to be a workspace; don't press for one. Someone else's work, an employer's or a client's, goes only where they say it may. Don't commit, push or make a repo before their yes.

If they want an old copy deleted: first show that it has nothing that exists only here, then ask about that folder by name, and look once more right before.

End with the list of their workspaces and one line: to add one later, they say "Add a workspace for ‹project›".

## If they want it back

`roots.before-workspaces` is the list as it was. A moved folder goes back with `mv`. A `CLAUDE.md` you wrote can go. Do it for them; don't hand them the commands.
