# Document tables brief

- Status: approved
- Approved by: user
- Approval date: 2026-08-14

## Problem

Obsidian's native table editor makes ordinary GFM tables easier to edit, but
GFM cannot persist several document-table affordances users expect from modern
block editors: explicit column widths, merged cells, and a header column.

The product needs a direct-manipulation table experience without replacing the
Markdown note with a second document model or making the note unreadable when
the plugin is disabled.

## Evidence

- Obsidian already supports inserting, selecting, sorting, reordering, copying,
  and pasting Markdown table rows and columns. Reimplementing only those
  commands would not close the meaningful product gap.
- GFM tables are leaf blocks. Cells accept inline content but not nested block
  content, and the syntax has no rowspan, colspan, or column-width fields.
- Feishu document tables model table cells as blocks and persist column widths,
  header rows/columns, and merge spans independently from cell text.

## Desired outcome

Users can manipulate an ordinary Markdown table visually and opt into a small
set of richer document-table layout features. The table remains a valid,
readable GFM table, while unsupported layout properties are stored as minimal,
inspectable metadata immediately after it.

## Approved product boundary

- Visual table insertion and direct row/column controls.
- Rectangular cell selection and bounded table operations.
- Column-width manipulation with portable fallback.
- Merge and split cells with no silent content loss.
- Header-row and header-column presentation controls.
- Standard tables remain standard GFM Markdown.
- Rich layout degrades to the underlying rectangular table without the plugin.

## Open architecture decision

Approve the exact adjacent HTML-comment schema and the merge safety behavior in
`ADR-0002-table-layout-metadata.md` before production-code implementation.
