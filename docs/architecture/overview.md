# Architecture overview

## Direction

Use Markdown as persistent state and derive a block-oriented runtime model in
the editor. Convert UI actions into narrow CodeMirror transactions that write
back to Markdown.

```text
Markdown file
→ parser and block locator
→ runtime block model
→ editor decorations and interaction controllers
→ validated transformation
→ CodeMirror transaction
→ Markdown file
```

## Module boundaries

```text
src/
  core/          Pure parsing, location, and transformation logic
  editor/        CodeMirror extensions, decorations, and transactions
  obsidian/      Plugin API adapters and workspace integration
  ui/            Menus, handles, toolbars, and modals
  settings/      Settings model and settings UI
  commands/      Stable command registration
```

Pure `core` modules must not import `obsidian`, CodeMirror, DOM, Node, or
Electron. This makes document transformations deterministic and easy to test.

## Dependency rule

Dependencies point inward toward `core`. UI and Obsidian adapters may use core
types; core never knows about the host application.
