# AI development contract

This repository uses artifact-driven, human-gated development. Agent roles are
review perspectives with narrow outputs, not long-lived conversational personas.

## Source-of-truth order

1. User-approved product decisions
2. Approved feature PRD
3. Accepted architecture decisions
4. Feature design and task plan
5. Code and automated tests
6. Verification evidence

When sources conflict, stop at the earliest conflicting level and request a
decision. Never silently reinterpret an approved requirement.

## Feature artifacts

Each feature lives in `docs/features/<number>-<slug>/`.

| Artifact | Owner | Required content | Consumer |
| --- | --- | --- | --- |
| `brief.md` | Product manager | Problem, evidence, desired outcome, open decisions | User, product manager |
| `prd.md` | Product manager | Scope, non-goals, requirements, acceptance criteria | User, architect, QA |
| `design.md` | Architect | Data model, APIs, flows, risks, migration, test seams | Engineer, QA |
| `tasks.md` | Architect | Ordered, bounded tasks with requirement IDs | Engineer, orchestrator |
| `test-plan.md` | Architect/QA | Acceptance matrix and test levels | Engineer, QA |
| `implementation.md` | Engineer | Changed paths, decisions, checks, deviations | QA, orchestrator |
| `qa-report.md` | QA reviewer | Criterion results, defects, regression risks | Engineer, orchestrator |
| `ux-review.md` | UX reviewer | Interaction evidence and discrepancies | Engineer, orchestrator |
| `acceptance.md` | Orchestrator | Final evidence, residual risk, user decision | User |

## Handoff Capsule

Every agent response ends with this compact structure. Artifacts contain the
detail; the capsule only routes work.

```yaml
handoff:
  feature: "NNNN-slug"
  stage: "define | design | implement | verify"
  status: "ready | needs-decision | blocked | failed"
  artifacts:
    - "repo-relative/path.md"
  decisions:
    - "Maximum five short decisions"
  open_questions:
    - "Maximum three questions; empty when none"
  risks:
    - "Maximum three material risks; empty when none"
  next: "user | orchestrator | product_manager | obsidian_architect | obsidian_engineer | qa_reviewer | ux_reviewer"
```

Do not include chain-of-thought, duplicate artifact bodies in the capsule, raw
command logs, complete diffs, or broad repository summaries.

## Lifecycle and gates

```text
draft
→ awaiting-product-approval
→ approved
→ designed
→ implementing
→ verifying
→ awaiting-user-acceptance
→ done
```

- Only the user changes a PRD from `awaiting-product-approval` to `approved`.
- Implementation starts only when `prd.md` is approved and `design.md`,
  `tasks.md`, and `test-plan.md` exist.
- One implementation agent owns production-code writes for a feature.
- QA and UX review may run in parallel after implementation checks pass.
- Only the user changes final acceptance to `accepted`.

## Required quality evidence

Before user acceptance, record results for:

- `npm run typecheck`
- `npm test`
- `npm run lint`
- `npm run build`
- relevant Markdown golden fixtures
- relevant manual test-vault scenarios
- known residual risks and untested platforms
