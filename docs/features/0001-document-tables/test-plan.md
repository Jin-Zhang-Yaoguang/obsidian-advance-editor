# Document tables test plan

- Status: proposed
- Blocked by: ADR-0002 approval

## Automated acceptance matrix

| Criterion | Test level | Evidence |
| --- | --- | --- |
| Valid GFM insertion | Unit + golden | Parsed output and exact Markdown |
| Minimal range edits | Unit + golden | Prefix/suffix byte equality |
| Row operations | Unit + golden | Shape, content, delimiter preservation |
| Column operations | Unit + golden | Shape, alignment, metadata coordinates |
| Escaped pipes/code | Unit | Cell parsing fixtures |
| CRLF preservation | Unit + golden | Exact line-ending fixture |
| Width round trip | Unit | Codec and transformation tests |
| Merge safety | Unit | Empty-range success, content rejection |
| Split safety | Unit | Geometry-only change |
| Header presentation | Unit | Metadata round trip, valid GFM body |
| Metadata cleanup | Unit + golden | Comment removed at default layout |
| Malformed table safety | Unit + golden | Exact unchanged source |

## Manual test-vault matrix

- Insert a 2×2 and larger table in an empty note and between existing blocks.
- Add, remove, and move first/middle/last rows and columns.
- Drag-select cells, use keyboard focus, and undo/redo every action.
- Resize columns in light and dark themes; reload the note and verify widths.
- Merge an empty rectangle, reload, split it, and verify fallback Markdown.
- Attempt to merge multiple non-empty cells and verify the note is unchanged.
- Toggle header presentation and verify plugin-disabled readability.
- Exercise the escaped-pipe table and malformed table in `test-vault/Tables.md`.
- Test a large table for interaction latency and decoration cleanup.

## Required repository checks

- `npm run typecheck`
- `npm test`
- `npm run lint`
- `npm run build`

## Residual test risk

- Mobile touch interactions are sampled but not release-blocking in phase one.
- Obsidian versions older than the manifest minimum are not supported.
