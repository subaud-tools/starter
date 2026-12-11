---
name: brainstorming
description: "Use when an idea, feature, component or behaviour change needs designing, before any creative work (creating features, building components, adding functionality, or modifying behavior) and before writing a spec or plan. Turns it into an approved design scoped to the correct change, kept as small as correctness allows: spikes and bounded designs in chat (with an optional browser visual companion), architectural designs and their spec on diazo's planning page."
---

# Brainstorming Ideas Into Designs

Adapted from obra/superpowers (MIT) at 8ca22db; its license is in the subaud starter repo at LICENSES/superpowers.

Turn an idea into a fully formed design through dialogue. Start by classifying how much process the request needs, then work through your path: understand the context, refine the idea, present a design, and get the user's approval.

## Establish Shared Understanding

The outcome of brainstorming is an understanding the user can recognize and correct, grounded in what the user wants to accomplish.

1. **Discover intent.** Use the request and available context to identify the intended outcome, who it is for, and what success looks like. When that information is missing, ask one focused question about purpose or intended use before proposing features or an approach. Knowing the app genre does not tell you why the user wants it. Gathering missing requirements does not ask the user to authorize the task again.
2. **Write back your understanding.** Summarize the intended outcome, relevant constraints, and success criteria in a short note the user can assess. Separate what the user said from assumptions. Invite correction and incorporate the answer before treating this as the design brief. On the architectural path this note is diazo's understanding card.
3. **Carry intent into the design.** Preserve the agreed understanding in the selected path's design artifact: the written spec for architectural work, or the in-chat design/probe for bounded work and spikes. Check proposed features and technical choices against that understanding.

When the request already supplies the purpose and constraints, reflect that understanding instead of asking the same questions again. Keep the note concise: its accuracy, and the chance to correct it, matter.

<HARD-GATE>
Before taking any implementation action, including invoking an implementation skill, writing product code, scaffolding, installing product dependencies, or creating an external project, complete the selected path's prerequisites:

- Spike: the user approves the question and probe.
- Bounded: the user approves the short in-chat design.
- Architectural: the user approves the written spec on diazo's page, then the written implementation plan there. The user's answers to the decisions only permit writing the spec; written-spec approval (Approve on the page) only permits invoking writing-plans.

A reply approves the stage actually presented. Approval of an idea or feature scope does not approve artifacts that do not exist yet. Resume at the earliest incomplete stage; do not turn one approval into permission to skip the rest of the selected path. Read-only project exploration is allowed while those prerequisites remain incomplete.
</HARD-GATE>

## Three Paths

Before your first question, classify the request and say the classification out loud ("this looks bounded, so I'll present a short design here rather than write a spec") so the user can override it:

- **Spike**: a feasibility question ("can we...", "is it possible...", "quick and dirty is fine") whose output is an answer, not code you keep. Present the question and what you'll try in 2-3 sentences, get a nod, then find out as cheaply as correctness allows. No design doc, no spec file. Report findings as a recommendation; anything you built stays labeled throwaway.
- **Bounded**: a well-scoped change to code that already exists in this repo: a new flag, a small endpoint, a one-file fix. Understanding the kind of app is not enough: bounded means the flow you are changing is already here to read. If there is no existing flow to change, the task is not bounded. Ask the clarifying questions that matter, present a short design IN CHAT (a few sentences to a few short paragraphs), and STOP. Implementation starts only after the user says yes to that design; a bounded task's approval is as hard a gate as an architectural one. No spec file, no implementation plan document.
- **Architectural**: new projects, new subsystems, changes that restructure how components fit together or alter interfaces others depend on. Run it in diazo: the understanding, the decisions with their approaches, and the written spec on diazo's page, then **writing-plans**.

When in doubt between two paths, take the heavier one. The ratchet is one-way: hidden complexity discovered mid-task upgrades the path: stop, say so, and step up. Nothing downgrades mid-task.

## Red Flags

| Thought | Reality |
|---------|---------|
| "I'll offer a menu" | Options steer the answer. Ask the why openly first; then options, each with its trade-off and your pick. |
| "This is too simple to need a design" | Follow the selected path: a bounded change gets a short chat design; an architectural change gets the written spec and planning handoffs. |
| "I'll call it bounded and skip the spec" | Reaching for a label to skip work IS the doubt. Take the heavier path. |
| "It's bounded and the design is obvious; I'll start while the user reads it" | The gate is the approval, not the design's length. Present, then stop until you hear yes. |
| "I understand this kind of app, so it's bounded" | Bounded measures the repo, not your familiarity. A new project has no existing flow; it is architectural. |
| "The spike works, so I'll keep the code" | A spike's output is an answer. Keeping the code is a new request: classify it. |
| "It grew, but I'm almost done; no need to re-classify" | Hidden complexity upgrades the path mid-task. Stop and say so. |
| "The user approved the spike, so the follow-up change is approved too" | Each task gets its own classification and its own approval. |

## Checklist

Classify first, announce the path, then create a task for each item on your path and complete them in order.

**Spike:**
1. **Explore project context**: enough to frame the probe
2. **Present question + probe plan**: 2-3 sentences
3. **Get approval**: a nod is enough
4. **Investigate**: as cheaply as correctness allows
5. **Report findings**: a recommendation; label anything built as throwaway

**Bounded:**
1. **Explore project context**: check files, docs, recent commits
2. **Ask clarifying questions**: one at a time, the ones that matter; when one would be clearer shown than described, show it with the visual companion (see "Visual Companion" below)
3. **Present short design in chat**: approach, files touched, testing, and what it leaves out
4. **Get approval**: STOP and wait for an explicit yes; presenting the design and starting in the same breath is skipping the gate
5. **Implement**: write the failing test first where the change has behavior to test; no plan document. When done, push and open a PR per the way of working's Git rules.

**Architectural:**
1. **Explore project context**: check files, docs, recent commits, and read `architectural.md` beside this skill: it holds the depth this path's cards and spec follow
2. **Open diazo**: load the diazo skill and open the planning folder with `diazo_open` (see "Where the spec goes" in `architectural.md`). A diazo folder has a kind, set as the folder opens: a bug or a failure to explain is an `investigation` (diazo's `investigation.md`), a ground-up system of several parts a `system` (diazo's `system.md`), anything else a `feature`
3. **Understanding and decisions on the page**: follow the diazo skill; each decision's options follow "Exploring approaches" in `architectural.md`
4. **Write and print the spec**: `spec.md` in the folder, self-reviewed ("Spec Self-Review" in `architectural.md`) before `diazo_print_spec`
5. **The user approves the spec on the page**: this is the written-spec approval
6. **Transition to implementation**: invoke **writing-plans** to create the implementation plan

**Terminal states are path-bound.** Architectural: the ONLY skill you invoke after brainstorming is writing-plans. Bounded: after approval, implementation proceeds directly; no plan document. Spike: the terminal state is a reported recommendation.

## The Process

This serves the bounded and architectural paths (a spike stops at the nod). For bounded work, context plus a few questions plus a short in-chat design is the whole process; the architectural path's depth is in `architectural.md`.

**Understanding the idea:**

- Check out the current project state first (files, docs, recent commits)
- Before asking detailed questions, assess scope: if the request describes multiple independent subsystems (e.g., "build a platform with chat, file storage, billing, and analytics"), flag this immediately. Don't spend questions refining details of a project that needs to be decomposed first: decompose it as `architectural.md` says.
- Ask the why first, as an open question with nothing to pick from. Once the why is known, sketch each option with its trade-off and say which you'd pick; never a bare "which one?"
- Ask as the way of working's Asking and explaining says: one question per message, only the forks you can't settle yourself.
- Before each question, check that its answer would change what gets built. If it wouldn't, don't ask: state the call you made and go on.
- Focus on understanding: purpose, constraints, success criteria

## Visual Companion

A browser companion shows mockups, diagrams and visual options during a bounded design. Decide for each question: **would the user understand this better by seeing it than reading it?** Before using it, read `visual-companion.md` beside this skill: when, how, and the loop.
