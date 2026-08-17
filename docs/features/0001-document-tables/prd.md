# Document tables PRD

- Status: approved
- Approved by: user
- Approval date: 2026-08-14

## Objective

Provide a Feishu-inspired document-table editing layer for Obsidian while
keeping the Markdown table body authoritative, portable, and readable.

## Scope

### R1 — Standard table compatibility

The plugin shall recognize valid GFM tables and preserve their body as valid
GFM after every operation. A table that uses no extended layout shall not gain
plugin metadata merely by being focused or edited.

### R2 — Visual insertion

The plugin shall expose a stable command that inserts a valid table at the
current editor selection. The initial table shall be usable with keyboard-only
navigation and undoable as one editor transaction.

### R3 — Direct row and column operations

For a valid table, the plugin shall support inserting, deleting, and reordering
rows and columns through discoverable controls. Operations shall preserve
unrelated note text and participate in Obsidian undo/redo.

### R4 — Cell selection

The editing layer shall support a rectangular cell selection that can be used
as the target of table operations. Selection is transient UI state and shall
not be written to the note.

### R5 — Column widths

Users shall be able to drag a column boundary to change its displayed width.
Widths shall be stored only when they differ from automatic layout and shall
degrade to normal Markdown auto-layout without the plugin.

### R6 — Merge and split

Users shall be able to merge a rectangular range and split a merged region.
The operation shall never silently discard cell content. Merge geometry shall
not replace or duplicate the GFM table body.

### R7 — Header presentation

Users shall be able to control header-row and header-column presentation. The
underlying GFM delimiter row remains valid even when the richer presentation
differs from standard Markdown rendering.

### R8 — Metadata lifecycle

Extended layout metadata shall be versioned, namespaced, inspectable, and
located immediately after the table. Removing the last extended property shall
remove the metadata comment. Invalid or stale metadata shall not corrupt the
table body.

### R9 — Safe failure

Malformed or ambiguous tables shall not be modified. The plugin shall present
a concise explanation instead of guessing at table boundaries or shape.

## Non-goals

- Spreadsheet formulas, filtering, freezing, conditional formatting, charts,
  data validation, or pivot behavior.
- Nested block content such as lists, code blocks, or multiple paragraphs
  inside a cell.
- Real-time collaboration, comments, mentions, permissions, or notifications.
- A second full table document stored in JSON or another sidecar file.
- Full mobile interaction hardening in this phase.
- Pixel-identical reproduction of Feishu UI or use of Feishu assets/code.

## Acceptance criteria

1. A newly inserted table is valid GFM and remains readable with the plugin
   disabled.
2. Row/column insertion, deletion, and movement change only the target table
   and its adjacent metadata.
3. Resizing a column round-trips through the approved metadata schema.
4. A merged range renders as one visual region while its rectangular GFM
   fallback remains intact.
5. Merging multiple non-empty cells is rejected or requires an explicit
   lossless conversion defined by the approved design.
6. Splitting a merged region removes only its merge geometry.
7. Header presentation round-trips without invalidating the GFM delimiter row.
8. Removing all rich layout resets the note to a metadata-free GFM table.
9. Malformed fixture tables are left byte-for-byte unchanged.
10. Typecheck, unit tests, lint, build, golden fixtures, and manual test-vault
    scenarios pass before acceptance.
