---
name: empirical-research
description: Checks a new request or idea for Local Catch against design-principles and project-goals, using evidence from the repo (code, tests, data, ADRs), and returns a verdict with citations. Use when someone asks "should we do X?", proposes a feature, or suggests a change in direction. Reconstruction inspired by poteto's Dec 28, 2026 post, not her skill.
---

# Empirical research (Local Catch)

> Reconstruction inspired by Lauren Tan's (poteto) post of Dec 28, 2026. Not her skill; she has not published it.

A verdict is advice. It does not approve building, merging, or deploying anything.

## Steps

1. **State the ask** in one or two sentences, in the glossary's words (`CONTEXT.md`).
2. **Read the criteria.**
   - `../design-principles/SKILL.md`, then open each source it points to that touches the ask (`CONTEXT.md`, `docs/adr/`).
   - `../project-goals/SKILL.md`: which of Ryan's three outcomes the ask helps, hurts, or leaves alone.
3. **Gather evidence from the repo.** Prefer what you can observe:
   - run `cd app && npm test` and name the tests that bear on the ask;
   - read the code paths involved (for example `app/src/lib/yieldSharing.js`, `app/src/lib/fishDataMerge.js`);
   - check the data (`app/src/data/fish_data_v3.js`, `npm run validate-data` in `app/`);
   - check merged PRs and issues for an earlier decision on the same question.
   Say what you checked and what you found. If a check could not run, say so.
4. **Decide the verdict:**
   - **Conflicts**: it contradicts a recorded principle or ADR, or hurts an outcome. Cite the source.
   - **Fits**: a recorded principle covers it and supports it, and it helps at least one outcome without hurting another.
   - **Needs Ryan**: everything else, including when no principle covers it, sources disagree, it would change a recorded decision, or it helps none of the outcomes.
5. **Report** in this shape:

```
Ask: ...
Verdict: Fits | Conflicts | Needs Ryan
Principles: <principle number and source file> ...
Goals: outcome 1/2/3: helps | hurts | unchanged
Evidence: <command run or file read>: <what it showed>
Open question for Ryan (only if Needs Ryan): <one question>
```

## Rules

- Cite a file (and section or test name) for every claim about a principle or goal.
- Current code can lag an accepted ADR while the Firebase move is in progress. When code and an accepted ADR disagree, report both and follow the ADR unless Ryan says otherwise.
- Do not invent principles, goals, or targets. A gap is a question for Ryan.
- Do not write findings into the repo unless Ryan asks.

## Eval

`evals/cases.md` holds past decisions where this skill should reach the same call Ryan's repo recorded.
