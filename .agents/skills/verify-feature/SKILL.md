---
name: verify-feature
description: Independently verify an implemented Obsidian feature against its approved PRD, design, test plan, and interaction expectations. Use after implementation checks pass, before user acceptance, or when asked for QA, UX review, regression review, or release readiness.
---

# Verify feature

Produce independent, evidence-backed QA and UX artifacts.

## Preconditions

Require the complete feature folder and an `implementation.md`. The primary
agent runs the quality commands; reviewers inspect evidence and the diff.

## Workflow

1. Run `npm run typecheck`, `npm test`, `npm run lint`, and `npm run build`.
2. Run relevant golden fixtures and manual test-vault scenarios.
3. Spawn `qa_reviewer` and `ux_reviewer` in parallel. Both remain read-only.
4. Persist their returned content as `qa-report.md` and `ux-review.md` using the
   bundled templates.
5. Resolve actionable findings through the single implementation writer, then
   repeat affected checks and independent review.
6. Produce `acceptance.md` with one row per `AC-###`, exact evidence, residual
   risk, and a user acceptance field.
7. Set feature status to `awaiting-user-acceptance`. Only the user may accept it.

## Output

- `qa-report.md`
- `ux-review.md`
- `acceptance.md`
- a Handoff Capsule

Do not call a feature complete because commands passed; every acceptance
criterion needs evidence.
