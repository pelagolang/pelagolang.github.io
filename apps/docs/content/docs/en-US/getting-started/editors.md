---
title: Editor setup
description: Syntax highlighting and live diagnostics for Pelago in VS Code, Zed and other editors.
---

Pelago has extensions for VS Code and Zed, and a Tree-sitter grammar for everything else. The extensions colour `.pel` files only; they never change your theme or workbench colours.

## The language server

Both extensions start `pelago lsp` in the background. It provides errors as you type, hover information, go to definition, find references, completion, a document outline, inlay hints, refactors and more; the full list is in [Language server](../tools/language-server.md). For this to work, install the `pelago` tool first (see [Install](./install.md)) and confirm that `pelago` runs in a new terminal. On Windows, restart the editor after changing `PATH`.

## VS Code

Install **Pelago** from the Visual Studio Marketplace, search for it in the Extensions view, or run:

```sh
code --install-extension pelagolang.pelago
```

If `pelago` is not on your `PATH`, set **Pelago: Server Path** in the settings to the full path of the executable. To install a build by hand, download the `.vsix` from the [latest release](https://github.com/pelagolang/vscode-pelago/releases), open the `...` menu in the Extensions view and choose **Install from VSIX...**.

The extension also recognises `pelago.yaml` and Islet's `islet.yaml`, `monorepo.yaml` and `islet.lock`: each gets its own file icon and light YAML colouring that uses your theme's colours. Snippets include `fn`, `struct`, `enum`, `switch`, `for`, `while`, `guard`, `defer`, `impl`, `import` and `braid`.

### Run, test and debug

The extension adds a play button for the open file and the commands Pelago: Run File, Build Executable, Check File or Folder and Format Workspace, which run `pelago` as tasks whose errors link to the source. Tests appear in the Testing view and can be run or debugged from there or from the **Run test** lens above a `test` block ([Testing](../tools/test.md)). Pressing F5 starts the [debugger](../tools/debugger.md). Semantic highlighting is off by default; turn it on with **Pelago: Semantic Highlighting**.

## Zed

The extension is not in the Zed registry yet (a search of the registry on 2026-12-22 found no Pelago entry). Clone [zed-pelago](https://github.com/pelagolang/zed-pelago), open the command palette, run `zed: install dev extension` and choose the folder. Zed compiles the grammar itself, so Rust must be installed through rustup.

The extension adds run buttons next to `fn main` and next to each `test` block, and the tasks `pelago run`, `pelago test`, `pelago build`, `pelago check` and `pelago fmt`. Zed can debug too: set a breakpoint and pick the debug entry from the run button ([Debugger](../tools/debugger.md)).

## Neovim, Helix and others

[tree-sitter-pelago](https://github.com/pelagolang/tree-sitter-pelago) is a Tree-sitter grammar with highlight queries. Any editor that loads Tree-sitter grammars can use it.

## Without an editor

`pelago highlight` colours a file in a terminal or as HTML:

```sh
pelago highlight --ansi hello.pel
pelago highlight --html hello.pel
```

Add `--theme light` or `--theme dark` to choose the palette.
