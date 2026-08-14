# Testing strategy

## Test pyramid

1. Pure unit tests for parsing and transformations
2. Golden Markdown input/output fixtures
3. CodeMirror integration tests for selections and transactions
4. Obsidian test-vault scenarios
5. Visual and interaction review for user-facing controls

## High-risk invariants

- No unrelated Markdown changes
- No data loss on malformed input
- Undo and redo restore exact states
- Links, embeds, code fences, tables, Unicode, and line endings survive edits
- Event handlers and decorations unload cleanly
- Reading mode remains usable without the plugin

## Required platforms

Desktop macOS is the initial manual-test baseline. Windows, Linux, iOS, and
Android remain explicit untested risks until their scenarios are executed.

## Evidence

Feature evidence belongs in its `qa-report.md`, `ux-review.md`, and
`acceptance.md`, not only in chat or CI logs.
