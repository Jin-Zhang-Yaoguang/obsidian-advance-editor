---
name: implement-feature
description: Implement one approved Obsidian plugin feature from its PRD, design, tasks, and test plan, including automated tests and concise implementation evidence. Use only when specification artifacts are complete and implementation is explicitly requested.
---

# Implement feature

Use one production-code writer and keep the change traceable to approved intent.

## Preconditions

Require `prd.md` with `status: approved`, plus `design.md`, `tasks.md`, and
`test-plan.md`. Stop with `needs-decision` if requirements are ambiguous or the
implementation requires an unapproved persistence/API/dependency decision.

## Workflow

1. Read only the feature artifacts, applicable ADRs, `AGENTS.md`, and relevant
   code before editing.
2. Mark `tasks.md` as `in-progress`.
3. Use `obsidian_engineer` as the sole production-code writer.
4. Add a failing test or fixture before the behavior when practical.
5. Implement the smallest coherent task; do not expand scope.
6. Run targeted checks after each task and the full required checks at the end.
7. Update task checkboxes and write `implementation.md` using the structure
   below. Record deviations instead of silently changing the design.

## Implementation artifact

`implementation.md` contains:

- requirement/task IDs delivered
- changed paths grouped by responsibility
- important implementation decisions
- automated and manual checks with results
- deviations from design
- residual risks and follow-up work

## Handoff

Return artifact paths and the Handoff Capsule only. Never paste a full diff,
complete test logs, or internal reasoning into the handoff.
