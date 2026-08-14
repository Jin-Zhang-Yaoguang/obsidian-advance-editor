---
name: investigate-bug
description: Reproduce, diagnose, fix, and independently verify an Obsidian plugin defect with minimal scope and regression evidence. Use for bug reports, broken editor interactions, Markdown corruption, failed tests, crashes, or behavior that differs from an approved requirement.
---

# Investigate bug

Treat reproduction evidence as the contract and keep fixes minimal.

## Workflow

1. Create `docs/features/bug-<number>-<slug>/bug-report.md` from the bundled
   template.
2. Reproduce before editing. If reproduction is impossible, document attempted
   scenarios and stop with `needs-decision`.
3. Use read-only exploration to identify the smallest responsible code path.
4. Add a failing regression test or golden fixture when feasible.
5. Use `obsidian_engineer` as the sole production-code writer for the fix.
6. Run targeted checks, then all required quality commands.
7. Use `qa_reviewer` for an independent regression review.
8. Record the fix, evidence, and remaining risk in `bug-report.md`.

## Scope escalation

If the fix requires a product behavior change, persistent format change, or
large refactor, stop and route it through `$define-feature`.

## Output

Return only the bug artifact path, changed/test paths, and a Handoff Capsule.
