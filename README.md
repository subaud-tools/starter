# subaud starter

A minimal [kempt](https://kempt.subaud.tools) config that sets up a machine for the
[subaud](https://subaud.tools) suite: tmux and Ghostty, the subaud 1.0
tools (muster, galley, kempt, tackle, diazo, billet) with the skills,
Claude Code plugin and pi channel each release ships, and the way of working:
shared rules and process skills for your agent. No shell config and no
personal settings; every file it links over yours is backed up first.

## Use it

You need a subaud.tools account with the suite. Your
[account page](https://subaud.tools/account/) gives you one line to paste in a
terminal on the machine:

```sh
curl -fsSL https://subaud.tools/setup.sh | sh -s -- <key>
```

[setup.sh](https://subaud.tools/setup.sh) signs the machine in, installs
Homebrew on macOS and tmux, installs Claude Code when no agent (Claude Code or
pi) is present, then runs

```sh
kempt init -yes -profile suite https://github.com/subaud-tools/starter.git
```

and opens your agent on "Get me started with subaud."

## What it installs

| Package | What |
|---|---|
| `core` | tmux |
| `terminal` | Ghostty and FiraCode Nerd Font on macOS: cast opens sessions in Ghostty |
| `way-of-working` | for Claude Code and pi: the shared rules (`way-of-working.md`), the process skills, the worker, reviewer and looker subagents, and what an agent may not read and may run without asking (below) |
| `kempt` | kempt itself, so `kempt update` keeps it current |
| `muster` | messages between agent sessions on this machine |
| `galley` | review a document with your agent on a page |
| `tackle` | cast, scratch and creel |
| `diazo` | plan a change with your agent on a shared page, with its kinds of work (feature, investigation, system, verify, research, design) |
| `billet` | your project workspaces in your own AWS account |

`kempt update` later pulls this repo and rolls every tool forward.

The rules, skills, subagents and permissions are pieces: `kempt.toml` names each one once, and kempt (0.164.0 or later) puts it where each agent reads it.

| Piece | Claude Code | pi |
|---|---|---|
| Rules | `~/.claude/rules/way-of-working.md` | `~/.pi/agent/APPEND_SYSTEM.md` |
| Skill | `~/.claude/skills/<name>` | `~/.pi/agent/skills/<name>` |
| Subagent | `~/.claude/agents/<name>.md` | `~/.pi/agent/agents/<name>.md` |
| Permission | `~/.claude/settings.json` | `~/.pi/agent/extensions/pi-permission-system/config.json` |

A piece goes to both agents unless its `agents` key names one: `pi-subagent-dispatch`, about choosing a subagent's model in pi, has `agents = ["pi"]`.

`settings/` holds the lists of settings kempt's Layers shows (the agents' and the pages' look), linked into `~/.config/kempt/settings` by the `pi`, `way-of-working` and `kempt` packages.

## Packages to adopt

These packages are not in `suite`; a machine adopts them on top of it. Ask your
agent, or run the command yourself:

| Package | What | Adopt it |
|---|---|---|
| `pi` | the pi coding agent on your Claude Code login (the claude-bridge provider), its extensions, and a permission policy that asks before any command no rule allows | `kempt adopt pi`, then apply (below) |
| `neovim` | Neovim with a LazyVim config, ripgrep, fd and FiraCode Nerd Font; an existing `~/.config/nvim` is backed up first | `kempt adopt neovim && kempt apply -yes` |
| `casebook` | triage your repos, branches and PRs with your agent; an hourly tidy service removes finished worktrees | `kempt adopt casebook && kempt apply -yes` |
| `muda` | find and fix delivery waste in your pipelines | `kempt adopt muda && kempt apply -yes` |
| `sift` | tidy your agent's instruction files | `kempt adopt sift && kempt apply -yes` |
| `imprint` | publish npm packages with your agent | `kempt adopt imprint && kempt apply -yes` |
| `cull` | weed out tests that don't earn their place | `kempt adopt cull && kempt apply -yes` |
| `sidebar` | yazi, which cast's sidebar runs; adopting it turns cast's sidebar on (`sidebar = true` in `~/.config/cast/config.toml`, on macOS); its config is linked into `~/.config/yazi` and an existing one is backed up first | `kempt adopt sidebar && kempt apply -yes` |

`kempt adopt` only saves the choice; `kempt apply` installs it. `pi` installs
with npm on Node 24. On macOS Node comes from Homebrew's `node@24`, which
Homebrew leaves off PATH; kempt 0.23.0 and later put it on PATH for its own
run, so one apply installs `node@24`, pi and pi's extensions (the package also
adds one line to `~/.zprofile` so later shells have it). On Linux kempt
0.121.0 and later install Node 24 into `~/.local` themselves; kempt checks
every step before it applies any, so run apply again until it has nothing
left to do (three applies cover Node, pi and pi's extensions):

```sh
kempt adopt pi
kempt apply -yes
pi --version
```

The account page's line does the same with ` pi` on its end.

## Hooks in pi

A hook is a command your agent runs at a set moment, such as a script that checks each shell command before it runs. The `pi` package installs [`@subaud-tools/pi-hooks`](https://www.npmjs.com/package/@subaud-tools/pi-hooks), which runs hooks written for Claude Code in pi, on any model. It reads yours from `~/.pi/agent/hooks.json`. A folder's own `.pi/hooks.json` runs only once pi has a saved yes for that folder. Its README lists what hooks don't protect you from. The starter has no hooks of its own.

Claude Code's own hooks, the ones in `~/.claude/settings.json` and in its plugins, don't run inside pi: the package sets `disableAllHooks` in `~/.pi/agent/claude-bridge.json`. To run a hook in pi too, write it as a hook piece in your own kempt layer, or add it to `~/.pi/agent/hooks.json`.

## What the agent may not read

The `way-of-working` package holds one list of permissions for both agents, and kempt writes each rule in both agents' files. Claude Code and pi may not read or change:

- environment files: names ending in `.env`, and names such as `.env.local`. Names ending in `.example`, such as `.env.example`, stay readable
- everything in `~/.ssh`, the public halves of your keys included
- the machine's token files: AWS credentials and sign-in caches, `~/.npmrc`, `~/.netrc`, `~/.git-credentials`, the GitHub CLI's token file, pi's, Claude's and Codex's credential files, the subaud token, each subaud tool's local page token, muster's hosted token, and the kube and docker configs
- the GnuPG and 1Password folders

Neither agent may run `git stash`, which hides work.

These rules hold whether or not you turn on yolo mode, and no allow rule beats them. Rules you added by hand to either file stay, but kempt orders pi's file so that never beats ask and ask beats allow: an allow you wrote inside a refused folder, or beside a wider ask, no longer wins. Neighbouring files that hold no secret, such as `~/.aws/config` and pi's `settings.json`, stay readable.

Two things differ between the agents:

- Claude Code refuses names such as `.env.local` only in the folder it runs in and the folders inside it, because its exceptions, here `.example`, reach no further. pi refuses them everywhere. Both refuse names ending in `.env` everywhere.
- pi tells the agent why it was refused and what to do instead. Claude Code has no place for a reason.

The rules stop an accident, and a simple instruction planted in something the agent reads. They are not a sandbox. These aren't always caught: a command that reads files without naming them, such as `grep -r` run in the folder that holds the file; one the agent doesn't check for file names, such as `git diff --no-index` in Claude Code; and a script that opens the file itself. A program such as `gh`, `aws` or `git push` still uses its own token when the agent runs it.

### What runs without asking

A rule goes by how a command starts, so whatever follows is allowed too, options included. Claude Code therefore gets only commands with no known option that runs another program:

- `git add`, `git commit` and `git ls-tree`
- `gh pr list`, `view`, `diff` and `checks`, `gh repo view`, `gh run list` and `gh run view`
- `muster`

Both agents also fetch pages from github.com. Claude Code goes on running plain reads such as `ls`, `cat` and `git status` without asking, as it does by itself.

pi runs those without asking, and these too:

- `git pull`, `fetch`, `status`, `log`, `diff`, `show`, `rev-parse`, `push --dry-run` and `-C <folder> status`
- `cd`, `ls`, `pwd`, `which`, `cat`, `head`, `tail`, `grep`, `sed -n`, `sort`, `wc` and `sleep`
- `go build`, `tmux capture-pane`, `galley` and `gh -R <repo>`
- `npm --version`, `npx --version`, `npx --help`, `pip --version` and `pip3 --version`, exactly as written

Some of these can do more than they look: `gh -R` can merge and delete, and `git push --dry-run --no-dry-run` pushes. A plain `git push` asks in pi unless yolo mode is on.

If you installed pi yourself, without the `pi` package, these rules are added to its permission file too. Limit a rule to one agent in Layers, on kempt's page.

## Checks

CI checks that `kempt.toml` parses, matches kempt's schema
(`.github/kempt.schema.json`, from `kempt schema`), and that the `suite`
profile selects every package but the ones to adopt, that each subagent and the
rules are one piece in `way-of-working`, and that pi's own policy denies
nothing, since a refusal is written once, for both agents. It also fails when a
tracked file holds a home path, an email address other than a noreply one, a
12-digit number or a private key. Run all three with `python .github/check.py`. On
a machine with kempt, `kempt lint kempt.toml` and
`kempt plan -manifest kempt.toml -profile suite` check it fully.

The `skills` check holds every skill under `skills/` to the standard in [SKILLS.md](SKILLS.md): a `Use when…` description, a `SKILL.md` of at most 10,000 bytes, one skill piece in `kempt.toml`, a line in the way of working's `## Which skill`, and the superpowers attribution on the six adapted from it.

The process skills are adapted in part from
[obra/superpowers](https://github.com/obra/superpowers) (MIT); its license is
in `LICENSES/superpowers`.

The starter itself is MIT licensed; see `LICENSE`.
