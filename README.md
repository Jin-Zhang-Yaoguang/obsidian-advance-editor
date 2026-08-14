# Obsidian Advance Editor

Obsidian Advance Editor is a local-first Obsidian community plugin project for
building a faster, more direct document-editing experience while keeping plain
Markdown as the source of truth.

## Project status

Version `0.1.0` establishes the plugin scaffold and the AI-assisted development
workflow. User-facing editor features are planned but are not implemented yet.

The first planned feature is fast visual table insertion and editing. See the
[product roadmap](docs/product/roadmap.md) for the current direction.

## Principles

- Keep vault content local and offline by default.
- Preserve readable Markdown when the plugin is disabled.
- Treat undo, redo, keyboard access, and data integrity as release requirements.
- Add network access or telemetry only with an explicit user decision.

## Development

Requirements: Node.js 18 or newer and npm.

```bash
npm install
npm run dev
```

Run all quality checks before publishing changes:

```bash
npm run typecheck
npm test
npm run lint
npm run build
```

The artifact-driven AI workflow is documented in
[`docs/ai-development.md`](docs/ai-development.md). Project-specific agents live
in `.codex/agents/`, and reusable workflows live in `.agents/skills/`.

## Manual installation

Build the plugin, then copy `main.js`, `manifest.json`, and `styles.css` into:

```text
<Vault>/.obsidian/plugins/obsidian-advance-editor/
```

Reload Obsidian and enable **Obsidian Advance Editor** under
**Settings → Community plugins**.

## License

This project is available under the [0BSD license](LICENSE).
