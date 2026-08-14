---
name: design-feature
description: Convert an approved feature PRD into a traceable Obsidian technical design, task plan, test plan, and proposed architecture decisions. Use after the user approves a PRD and before any production-code implementation begins.
---

# Design feature

Transform approved intent into bounded implementation artifacts.

## Preconditions

- `prd.md` exists and has `status: approved`.
- Every requirement and acceptance criterion has an ID.

If either condition fails, return `needs-decision` and do not continue.

## Workflow

1. Read `AGENTS.md`, `docs/ai-development.md`, `docs/architecture/`, and the
   feature PRD.
2. Inspect only relevant code and official Obsidian/CodeMirror documentation.
3. Use `obsidian_architect` for a read-only design pass on non-trivial features.
4. Copy the bundled design, task, and test-plan templates to the feature folder.
5. Map each design component and task to `REQ-###` and each test scenario to
   `AC-###`.
6. Prefer pure core logic plus thin editor/Obsidian adapters.
7. Create an ADR proposal when persistence, public API boundaries, dependencies,
   compatibility, or a hard-to-reverse choice changes.
8. Stop for user approval when `AGENTS.md` defines an approval gate.

## Output

Produce only:

- `design.md`
- `tasks.md`
- `test-plan.md`
- proposed ADR files when needed
- a Handoff Capsule

Do not implement production code.
