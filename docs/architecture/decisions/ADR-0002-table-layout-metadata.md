# ADR-0002: Adjacent metadata for document-table layout

- Status: proposed
- Date: 2026-08-14
- Decision owner: user

## Context

GFM tables cannot represent column widths, merged cells, or a header column.
The product requires those layout features while keeping the Markdown table as
the authoritative content and preserving a useful plugin-free fallback.

The repository forbids a second full document sidecar and requires explicit
approval for any persistent note or metadata format.

## Options considered

### A. Adjacent namespaced HTML comment

```md
| Name | Status |
| --- | --- |
| Example | Done |

<!-- local-doc:table={"version":1,"columns":[160,120],"headerColumn":true,"merges":[]} -->
```

Advantages:

- The table body remains valid GFM.
- Metadata is local to and moves with the table.
- Markdown renderers hide the metadata while text editors can inspect it.
- Git diffs, recovery, and version migration remain straightforward.

Costs:

- Editing or moving only the table body outside the plugin can orphan metadata.
- Other formatters may delete HTML comments.

### B. Frontmatter map keyed by generated table IDs

Rejected because it requires adding stable IDs, creates distant coupling, and
makes copied tables easy to detach from their layout.

### C. JSON sidecar

Rejected because it creates a second synchronization surface and violates the
project's source-of-truth rule.

### D. Raw HTML table

Rejected because it sacrifices normal Markdown table editing and produces a
poor source-view experience.

## Proposed decision

Use option A with these rules:

- Namespace: `local-doc:table`.
- JSON schema begins with integer `version: 1`.
- Optional fields are `columns`, `headerRow`, `headerColumn`, and `merges`.
- The comment is the first block immediately after the table, separated by one
  blank line.
- Default-valued fields are omitted; an empty layout removes the comment.
- Unknown versions and invalid values are ignored without modifying the table.
- The rectangular GFM cells remain the only durable cell-content store.
- Merge is allowed only when all covered cells except the anchor are empty.

## Consequences

- Disabling the plugin reveals a normal rectangular table with all durable
  content intact.
- Layout can be lost if an external tool strips comments, but content survives.
- A future rich-table format for nested block cells will require a new ADR and
  migration path rather than extending this schema into a parallel document.

## Approval requested

Approve or reject the proposed decision before implementation begins.
