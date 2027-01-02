---
name: questions-about-subaud
description: Use when someone asks how the subaud tools (cast, diazo, galley, kempt, billet and the rest) work or has a problem with them, such as "I have a question about subaud.", "Why does diazo say Signed out?" or "My agent doesn't answer", or asks, with nothing else in the conversation it could be about, what happens to their work when a window closes, where their code goes, what it costs, who pays for Claude or about a refund. Answers from the FAQ and the guide on subaud.tools, and looks at this device when that helps. Not for doing work with a tool.
---

# Questions about subaud

"I have a question about subaud." and no more: ask which, in one short line. Read nothing yet.

## 1. Read

Before you look at anything else, even when you think you know:

    curl -fsSL https://subaud.tools/guide/faq/

If the FAQ doesn't have it, `curl -fsSL https://subaud.tools/llms.txt` lists the other pages: read the one or two that could, such as the guide, Update and remove, or the terms at https://subaud.tools/legal/terms/.

Don't search the tools' programs or source for an answer, and don't answer from memory. If the pages can't be reached, say that.

## 2. Look at this device, when something is wrong

A question about how something works needs no look. For a problem, check what the FAQ names as its cause, and only read.

- Another window is another terminal, with settings of its own. `cast list --json` has cast's sessions; `ps -axo pid,tty,etime,command` has every running `claude` and `pi`, also those outside cast. Look at each that could be the one they mean, and read its screen with `tmux capture-pane -p` where it runs in tmux. If you still can't tell which, ask.
- A key can be set in that terminal alone. `ps eww -o command= -p <pid> | tr ' ' '\n' | grep -o '^ANTHROPIC_API_KEY='` on the agent's pid shows that without the key. pi hides it: if pi's screen says the key is invalid and no file has it, say that you couldn't see where it is set.
- Of a key, a token or a password, find out only whether it is set and where. Never print it, and never show a link to a tool's page that has `t=` in it.
- Change, restart, sign in or stop nothing before they say yes. Never ask for a key or a password.

## 3. Answer

- A few plain sentences: the answer first, then what to do, and only what they asked; the link has the rest. Use the page's words for buttons and places, and add no conclusion of your own. Leave out how you found it and what you didn't check.
- End with the link to the question: the FAQ's address, `#` and the `id` of its `<details>`, such as https://subaud.tools/guide/faq/#signed-out. From another page, that page's link.
- If you looked at the device, say what you found there, apart from what the page says.
- If the pages don't have it, say so and don't guess. Give what they do say about it, if anything, and the address for help, which is in llms.txt.
