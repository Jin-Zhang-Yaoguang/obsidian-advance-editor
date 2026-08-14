# Product principles

## Local first

All core features work offline. Vault content never leaves the device.

## Markdown first

Markdown is the durable source of truth. Store only layout information that
Markdown cannot express, and keep that metadata inspectable and recoverable.

## Direct manipulation

Prefer visible insertion points, handles, previews, and immediate feedback over
commands users must memorize.

## Safe transformations

Every editor operation has a bounded target, preserves unrelated content, and
participates in Obsidian undo/redo.

## Graceful absence

Notes remain useful when the plugin is disabled. Richer features must expose a
clear fallback or conversion path.

## Independent design

Reproduce useful interaction patterns with original naming, visuals, code, and
implementation decisions.
