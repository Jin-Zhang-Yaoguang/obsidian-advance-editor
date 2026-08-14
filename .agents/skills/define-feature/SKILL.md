---
name: define-feature
description: Turn a new Obsidian plugin feature idea, interaction request, or scope change into a bounded brief and approval-ready PRD. Use before design or implementation when the user proposes behavior, changes acceptance criteria, or asks what should be built.
---

# Define feature

Create the product contract before code or technical design.

## Workflow

1. Read `AGENTS.md`, `docs/ai-development.md`, and `docs/product/`.
2. Select the next four-digit feature number and a short kebab-case slug.
3. Create `docs/features/<number>-<slug>/`.
4. Copy `assets/brief-template.md` and `assets/prd-template.md` into the folder.
5. Ask only questions that materially change scope, behavior, or acceptance.
6. Use the `product_manager` agent for a read-only independent draft when the
   feature is non-trivial. Persist its returned artifacts through the primary
   agent; do not pass its raw analysis onward.
7. Make requirements observable and label them `REQ-###`. Label acceptance
   criteria `AC-###` and map each criterion to at least one requirement.
8. Mark the PRD `awaiting-product-approval` and stop. Do not design or code.

## Output

Produce only:

- `brief.md`
- `prd.md`
- a Handoff Capsule from `docs/ai-development.md`

The user alone may change the PRD status to `approved`.
