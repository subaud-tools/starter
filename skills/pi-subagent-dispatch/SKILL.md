---
name: pi-subagent-dispatch
description: Use when dispatching subagents from a pi session (Agent tool) — implementers, reviewers, or any child model call — to pick the model and provider, or when a dispatch fails (extra-usage 400, prompt-capture error, tool-schema `minimum` rejection).
---

# Dispatching pi subagents

This skill is pi's: it is linked into pi only, since Claude Code runs its subagents on its own login and models.

Verified 2026-10-04 on pi 1.0.1 and `@tintinweb/pi-subagents` 0.19.0.

## Choosing the model

**reviewing-a-change** says when to review and what to send; this is how to pick the models. The `worker` and `reviewer` agent files carry **no `model:` or `isolated:` lines**, so the dispatch decides. (Frontmatter is authoritative in pi-subagents: a pinned field can't be overridden at dispatch.)

| Role | Model |
|---|---|
| `worker` (implementer) | omit `model`: it inherits the session model. Routine work: pass a smaller model on the same provider, e.g. a Sonnet model on `claude-bridge`. Never the smallest tier |
| `reviewer`, first dispatch | a Claude model, on `claude-bridge` |
| `reviewer`, second dispatch | an OpenAI model, on a provider you have signed in to with `/login` |
| Security review | the same two dispatches |
| Security question | a model from the family this session isn't on |

Claude runs through the `claude-bridge` provider, on the Claude Code login. Don't use the direct `anthropic/*` provider for children unless you have signed in to it.

When one family can't run, **reviewing-a-change** says what to do. If that is because its provider isn't signed in, add to the line you give the user that `/login` brings it back.

Dispatch with `isolated: false` (the default). Name the brief and report files in the prompt.

## Failure signatures

| Signature | Cause | Fix |
|---|---|---|
| `400 Third-party apps now draw from your extra usage...` | Server-side classifier keys on pi's harness block in a child's system prompt; built-in `general-purpose` children carry it | Use a custom agent (`worker`, `reviewer`, or a `.pi/agents/*.md`) with its own lean prompt, never `general-purpose` |
| `prompt-capture: no capture for this N-char system prompt` | Seen with `claude-bridge/*` children dispatched `isolated: true` | Dispatch bridge children with `isolated: false` |
| `400 tools.N.custom: For 'number' type, property 'minimum' is not supported` | A tool schema uses JSON-Schema `minimum`, which the direct `anthropic/*` API rejects | Re-dispatch on `claude-bridge/*` |
| `Cannot find module .../dist/bundle/chunks/<provider>-*.js` (e.g. `openai-responses-*`, `anthropic-messages-*`) | The session started before a pi upgrade and never loaded that provider's code; the upgrade replaced the files. Providers already used in the session keep working | Restart pi (resume the session). Check with a fresh `pi -p --no-session --model <m> ...` |

## Smoke test

After a harness change, dispatch each model you plan to use with the prompt "Reply with exactly the word: ready" and `max_turns: 1`. (A `worker` may answer `NEEDS_CONTEXT` instead: it wants a brief. That still proves the model runs.) Outside a session: `pi -p --no-session --model <provider/model> "Reply with exactly the word: ready"`.
