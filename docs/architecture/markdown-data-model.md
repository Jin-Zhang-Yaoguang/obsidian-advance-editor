# Markdown data model

## Durable state

The `.md` file is the authoritative document. The plugin may construct a block
tree in memory, but must not maintain a second full document as a sidecar.

## Stable identity

Use native Obsidian block IDs only when a feature needs stable identity:

```md
Paragraph content. ^local-block-id
```

Do not add IDs to every paragraph by default.

## Standard tables

Keep GFM Markdown as the table body. Layout properties that GFM cannot express
may use a namespaced HTML comment immediately after the table:

```md
| Name | Status |
| --- | --- |
| Example | Done |

<!-- local-doc:table={"version":1,"columns":[160,120]} -->
```

Any persistent metadata format requires an ADR and explicit user approval
before implementation.

## Unsupported richness

Merged cells, nested blocks in cells, and other non-GFM behavior require a
separate rich-table proposal with fallback, conversion, migration, and recovery
behavior. They are not implicit extensions of the standard table format.

## Transformation contract

- Parse before modifying.
- Reject ambiguous or malformed targets instead of guessing.
- Change the smallest possible range.
- Preserve line endings and unrelated whitespace when feasible.
- Group one user operation into one undoable transaction.
