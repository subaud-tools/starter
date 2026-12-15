# subaud starter

The starter is a [kempt](https://kempt.subaud.tools) configuration for the
[subaud](https://subaud.tools) suite. It lists the tools, settings and shared
instructions for your agents. The setup line connects your machine and asks
kempt to apply that configuration.

## Use it

On your [account page](https://subaud.tools/account/), choose **Connect and
set up** and select Claude Code or pi. Run the one-use line in a terminal on
that machine within 15 minutes. Don't paste it into chat. If it expires, get
a new line.

[Setup](https://subaud.tools/setup.sh) installs Homebrew on a Mac and makes
sure tmux and Claude Code are installed, even if you already have pi. Choosing
pi adds it alongside Claude Code. Setup can add `~/.local/bin` to your shell's
`PATH`, the list of folders it searches for commands. cast's setup adds a line
to `~/.zshrc` to load its shell integration.

- New to kempt? Setup starts with this repo's `suite` profile, the default set of packages.
- Already following the starter? Setup updates your saved selection.
- Using your own configuration? Setup adds the starter underneath it so your settings take precedence.

On a Mac, follow the Chrome prompts. On Linux, run the printed `tmux -L … attach -t …`
command in your terminal. Setup supplies "Get me started with subaud." when
it creates a new cast session. Finish any sign-in your agent requests. Say the
same words to replay the walks or start them in an existing session.

## What it installs

The seven supported tools in 1.0 are **kempt, cast, creel, diazo, galley,
muster and billet**. The `tackle` package also installs scratch. Neither
scratch nor optional extras such as the sidebar and yazi have separate 1.0
support.

| Package | What |
|---|---|
| `core` | tmux |
| `terminal` | Ghostty and FiraCode Nerd Font on a Mac: cast opens sessions in Ghostty |
| `way-of-working` | the shared rules (`way-of-working.md`), loaded by Claude Code through one import line in `~/.claude/CLAUDE.md` and by pi as `~/.pi/agent/APPEND_SYSTEM.md`, and the process skills, each a skill entry, linked into `~/.claude/skills` and `~/.pi/agent/skills`; for Claude Code, also the worker, reviewer and looker subagents (`~/.claude/agents`) and the read denies below, added to `~/.claude/settings.json` |
| `kempt` | kempt itself, so `kempt update` keeps it current |
| `muster` | messages between agent sessions on this machine |
| `galley` | review a document with your agent on a page |
| `tackle` | cast, scratch and creel |
| `diazo` | plan a feature, investigate a problem, design a system, verify a change or research a question with your agent |
| `billet` | your project workspaces in your own AWS account |

Use `kempt outdated` to see what's behind. `kempt update` pulls this repo
and applies updates for your selection. Pinned tools stay at the version you
selected. If kempt holds
a major upgrade, review the named tool and run `kempt upgrade <name>` to
approve that upgrade separately.

`settings/` holds the lists of settings kempt's Layers shows (the agents' and the pages' look), linked into `~/.config/kempt/settings` by the `pi`, `way-of-working` and `kempt` packages.

## Packages to adopt

These packages are not in `suite`; a machine adopts them on top of it. Ask your
agent, or run the command yourself:

| Package | What | Adopt it |
|---|---|---|
| `pi` | the pi coding agent on your Claude Code login (the claude-bridge provider), its extensions, the worker, reviewer and looker subagents, and a permission policy that asks before any command off its allow list | `kempt adopt pi`, then apply (below) |
| `neovim` | Neovim with a LazyVim config, ripgrep, fd and FiraCode Nerd Font; an existing `~/.config/nvim` is backed up first | `kempt adopt neovim && kempt apply -yes` |
| `casebook` | triage your repos, branches and PRs with your agent; an hourly tidy service removes finished worktrees | `kempt adopt casebook && kempt apply -yes` |
| `muda` | find and fix delivery waste in your pipelines | `kempt adopt muda && kempt apply -yes` |
| `sift` | tidy your agent's instruction files | `kempt adopt sift && kempt apply -yes` |
| `imprint` | publish npm packages with your agent | `kempt adopt imprint && kempt apply -yes` |
| `cull` | weed out tests that don't earn their place | `kempt adopt cull && kempt apply -yes` |
| `sidebar` | yazi, which cast's sidebar runs; adopting it turns cast's sidebar on (`sidebar = true` in `~/.config/cast/config.toml`, on a Mac); its config is linked into `~/.config/yazi` and an existing one is backed up first | `kempt adopt sidebar && kempt apply -yes` |

`kempt adopt` only saves the choice; `kempt apply` installs it. `pi` installs
with npm on Node 24. On a Mac Node comes from Homebrew's `node@24`, which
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

## What the agent may not read

The `pi` package's permission policy refuses agent reads of environment files
(`.env`), `~/.ssh`, and the machine's token files: AWS credentials and sign-in
caches, `~/.npmrc`, `~/.netrc`, the GitHub CLI's token file, pi's and Claude's
credential files, the subaud token, each subaud tool's local page token,
muster's hosted token, the kube and docker configs, GnuPG and 1Password
folders. The rules hold whether or not you turn
on yolo mode.

They stop an accident, and a simple instruction planted in something the agent
reads. They are not a sandbox: a path hidden inside a script or a wildcard is
not caught, and a program such as `gh`, `aws` or `git push` still uses its own
token when the agent runs it. Neighbouring files that hold no secret, such as
`~/.aws/config`, pi's `settings.json` and the public halves of your SSH keys
(`~/.ssh/*.pub`), stay readable.

Claude Code is denied the same files. The `way-of-working` package adds one `Read` deny rule for each of those paths to `permissions.deny` in `~/.claude/settings.json`. The rules are added to the list: rules you already have there stay, and so do your other settings. A deny rule holds in every permission mode, and an allow rule cannot override it.

In Claude Code, a rule stops the Read, Edit and Write tools on a matching path, and a shell command that names the file to a command Claude Code recognizes, such as `cat`, `head`, `tail` or `sed`. For the Grep and Glob tools, Claude Code applies it as a best effort. A rule does not stop a command that reads files without naming them, such as `grep -r` run in the folder that holds the file, or a script that opens the file itself. As with pi, a program such as `gh` or `aws` still uses its own token.

Three things differ from pi. Claude Code denies all of `~/.ssh`, the public halves of your keys included, because its rules cannot make an exception inside a denied folder under your home directory. Files named `.env.local`, `.env.production` and the like are denied in the folder Claude Code runs in and the folders under it, not everywhere on the machine, so that `.env.example` can stay readable; files whose names end in `.env` are denied everywhere. And Claude Code gives the agent no reason with a refusal, where pi's policy tells it what to do instead.

## Checks

CI checks that `kempt.toml` parses, matches kempt's schema
(`.github/kempt.schema.json`, from `kempt schema`), and that the `suite`
profile selects every package but the ones to adopt, and that the deny list
for Claude Code is pi's policy, path for path. It also fails when a
tracked file holds a home path, an email address other than a noreply one, a
12-digit number or a private key. Run all three with `python .github/check.py`. On
a machine with kempt, `kempt lint kempt.toml` and
`kempt plan -manifest kempt.toml -profile suite` check it fully.

The `skills` check holds every skill under `skills/` to the standard in [SKILLS.md](SKILLS.md): a `Use when…` description, a `SKILL.md` of at most 10,000 bytes, links into both harnesses, a line in the way of working's `## Which skill`, and the superpowers attribution on the six adapted from it.

The process skills are adapted in part from
[obra/superpowers](https://github.com/obra/superpowers) (MIT); its license is
in `LICENSES/superpowers`.

The starter itself is MIT licensed; see `LICENSE`.
