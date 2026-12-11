# The plan template

Read this before writing the header of a plan outside diazo (writing-plans' "Plan Document Header" step). A plan in a diazo folder follows the shape `diazo_print_plan` checks instead.

## Plan Document Header

**Every plan MUST start with this header:**

```markdown
# [Feature Name] Implementation Plan

> **For agentic workers:** Execute with the executing-plans skill. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** [One sentence describing what this builds]

**Scope:** [What the change includes, and what it leaves out for later]

**Risk:** [What a mistake in this plan would destroy, and how it is undone]

**Cost:** [Go steps and walkthrough steps for the user; any new program; any gate the spec didn't have]

**Architecture:** [2-3 sentences about approach]

**Tech Stack:** [Key technologies/libraries]

**Spec:** [path to the spec/design doc this plan implements; the plan argues from the spec, so the spec travels with it; executors read both]

**Worktree and branch:** [resolve the canonical clone and workspace from its workspace instructions before naming the worker's worktree; path and branch name follow the way of working's Git rules]

## Global Constraints

[The spec's project-wide requirements (version floors, dependency limits, naming and copy rules, platform requirements), one line each, with exact values copied verbatim from the spec. Every task's requirements implicitly include this section.]

## Review Focus

[Up to five input classes or failure modes the spec implies but no task's tests exercise that are most likely to bite a person using this software, one line each, naming the input or condition and the behavior a reasonable person would expect, most likely first. Only cases that have happened or that a real user will hit this week; the rest are follow-ups. For each line, add the test that pins it to the task that owns the code. The final reviewer checks each line deliberately.]

## Follow-ups

[One line each: cases and options considered and not built, with why not yet.]

---
```

## Task Structure

````markdown
### Task N: [Component Name]

**Files:**
- Create: `exact/path/to/file.py`
- Modify: `exact/path/to/existing.py:123-145`
- Test: `tests/exact/path/to/test.py`

**Interfaces:**
- Consumes: [what this task uses from earlier tasks: exact signatures]
- Produces: [what later tasks rely on: exact function names, parameter and return types]

- [ ] **Step 1: Write the failing test**

```python
def test_specific_behavior():
    result = function(input)
    assert result == expected
```

- [ ] **Step 2: Run test to verify it fails**

Run: `pytest tests/path/test.py::test_name -v`
Expected: FAIL with "function not defined"

- [ ] **Step 3: Implement `function(input: InputType) -> ResultType` in `exact/path/to/file.py`**

One line on the approach when the signature and the test leave a choice (which library call, which data structure); a code block only for an algorithm they do not determine.

- [ ] **Step 4: Run test to verify it passes**

Run: `pytest tests/path/test.py::test_name -v`
Expected: PASS

- [ ] **Step 5: Commit**

```bash
git add tests/path/test.py src/path/file.py
git commit -m "feat: add specific feature"
```
````
