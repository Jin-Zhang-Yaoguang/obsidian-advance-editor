# ADR-0001: Markdown is the source of truth

- Status: accepted
- Date: 2026-08-14

## Context

The project wants block-oriented direct manipulation while preserving the local,
portable files that make Obsidian valuable.

## Decision

Persist ordinary document content as Markdown. Build the block tree at runtime.
Store only capabilities that Markdown cannot represent as minimal, versioned,
inspectable metadata. Do not persist a parallel complete JSON document.

## Consequences

- Notes remain readable without the plugin.
- Drag/drop and rich editing require careful range transformations.
- Pure transformation logic becomes a critical tested subsystem.
- Some rich document structures require explicit fallback formats and separate
  approval rather than silent extension.
