# Document tables design

- Status: proposed
- Depends on: ADR-0002 approval

## Architecture

```text
Markdown table + optional adjacent metadata
→ pure table parser and source ranges
→ validated table model
→ CodeMirror decorations and transient selection state
→ pure transformation
→ one CodeMirror transaction
```

Core parsing and transformations live under `src/core/tables/` and do not
import Obsidian, CodeMirror, or DOM APIs. Editor integration and decorations
live under `src/editor/tables/`. Commands remain thin registration adapters.

## Runtime model

```ts
interface MarkdownTable {
	from: number;
	to: number;
	lineEnding: "\n" | "\r\n";
	header: TableRow;
	delimiter: TableDelimiterCell[];
	rows: TableRow[];
	metadataRange?: { from: number; to: number };
	layout?: TableLayoutV1;
}

interface TableLayoutV1 {
	version: 1;
	columns?: number[];
	headerRow?: boolean;
	headerColumn?: boolean;
	merges?: Array<{
		row: number;
		column: number;
		rowSpan: number;
		columnSpan: number;
	}>;
}
```

Rows use visual zero-based coordinates including the Markdown header row.

## Parsing rules

- Recognize only rectangular GFM tables with a header row and delimiter row.
- Respect escaped pipes and pipes inside inline code spans.
- Preserve original cell text and unrelated whitespace where the operation
  does not require normalization.
- Bind metadata only when it is the first non-table line immediately following
  the table and matches the approved namespace.
- Ignore unsupported metadata versions and expose a non-destructive warning.

## Transformation rules

- Every operation parses and validates the target before producing an edit.
- A single user operation returns one replacement range and replacement text.
- Structural row/column edits update layout coordinates in the same edit.
- Column deletion removes or clips affected merge regions only when doing so is
  deterministic; otherwise the operation is rejected.
- Metadata is serialized in a stable key order to produce reviewable diffs.

## Merge behavior

- The selected rectangle must be at least two cells.
- Merge ranges cannot overlap.
- Only the anchor cell (top-left) may be non-empty. If another selected cell is
  non-empty, merging is rejected with a message; no content is altered.
- Covered cells remain present and empty in GFM. Without the plugin, the table
  displays as an ordinary rectangular table.
- Splitting deletes the matching merge entry and leaves all cells untouched.

This deliberately avoids the destructive behavior common in spreadsheet
merges and leaves a future explicit "combine contents" flow out of scope.

## Column width behavior

- Dragging uses preview-only CSS until pointer release.
- Committing clamps widths to an accessible minimum and finite maximum.
- Widths are stored as integer CSS pixels.
- Missing entries mean automatic width. When all entries are automatic, the
  `columns` property is omitted.

## Header behavior

- `headerRow` defaults to `true`, matching GFM semantics.
- `headerColumn` defaults to `false`.
- Setting `headerRow: false` changes plugin presentation only; the delimiter
  row remains because removing it would make the fallback cease to be a GFM
  table.

## UI flow

- A command inserts a table using a small row/column picker.
- Hovering table edges reveals add-row/add-column controls.
- Clicking a cell focuses editing; dragging across cells creates a rectangular
  selection.
- A compact context menu exposes insert, delete, move, merge/split, and header
  actions according to the current selection.
- Column boundaries expose resize cursors and a live width preview.

## Accessibility

- Every pointer action has a command or keyboard route.
- Controls have accessible labels and visible focus states.
- Selection is conveyed with both color and border treatment.
- Width clamping prevents fully collapsed columns.

## Risks

- CodeMirror's rendered-table DOM may change across Obsidian versions; prefer
  public editor extensions and narrowly scoped decorations.
- Escaped pipes and inline code spans make naive line splitting unsafe.
- Reordering around merged geometry is easy to make ambiguous; reject cases the
  core cannot transform deterministically.
- Mobile pointer behavior remains a residual risk for this phase.

## Test seams

- Pure parser fixtures for valid, escaped, malformed, CRLF, and metadata cases.
- Pure transformation golden tests for each structural operation.
- Metadata parse/validate/serialize round trips.
- Editor integration tests limited to transaction construction and state.
- Manual test-vault scenarios for visual controls, undo/redo, focus, and theme
  compatibility.
