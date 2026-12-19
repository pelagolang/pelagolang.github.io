---
title: Language server
description: "Editor features from pelago lsp: diagnostics, navigation, hints, refactors and source actions, and what the VS Code extension adds."
---

`pelago lsp` is a language server built into the compiler. It speaks the Language Server Protocol over standard input and output, so any editor with a client can use it. The [VS Code and Zed extensions](../getting-started/editors.md) start it for you.

## Features

### Understanding code

| Feature | What you get |
| --- | --- |
| Diagnostics | Errors and warnings from every compiler stage as you type, cleared as soon as they are fixed. Syntax errors in the open file show at once. |
| Hover | A function's signature, the shape of a type, the type of an expression, and the types of a struct's fields. |
| Go to definition | Works across the files of a package. It also works for library names and modules: the library source opens as a read-only copy written to a temporary folder. A few built-in functions have no source, and for those nothing opens. |
| Go to type definition | From a value to the declaration of its type. |
| Go to implementation | To the implementations of an interface or of one of its methods. |
| Find references | Every use of a name in the package. |
| Document highlight | The other uses of the name under the cursor, in the same file. |
| Workspace symbol search | Finds a function or type by name anywhere in the package. |
| Call hierarchy | Incoming calls (who calls this function) and outgoing calls (what it calls). |
| Signature help | The parameters of a call, including calls written with `!` or `!!`, such as `xs.push!(4)`. |
| Inlay hints | The type of a name declared without one, and the parameter name in front of each call argument. |
| Outline | The functions and types of the current file. |
| Folding ranges | Fold a block, a function or a type. |
| Selection ranges | Grow or shrink the selection step by step along the syntax tree. |
| Code lens | A reference count above each declaration that opens the references view, a Run lens above `main`, and a Run test lens above each `test` block (see [Testing](./test.md)). |
| Semantic colours | Highlighting that knows functions from methods and types from variables, and tags library methods as methods. The server provides it, and the VS Code extension leaves it off by default so that your theme and the TextMate colours stay in charge; the setting `pelago.semanticHighlighting` turns it on. |

### Changing code

| Feature | What you get |
| --- | --- |
| Quick fixes | "Did you mean" suggestions for a misspelt name, and a hint with a quick fix for an unused import. |
| Rename | Renames a name and all its uses; the library and built-ins cannot be renamed. |
| Completion | Keywords, declarations and locals. After a dot on a list, a string or a number it lists only the methods of that type. |
| Refactors | Extract to constant, extract to function and inline constant, offered as code actions. |
| Source actions | Remove all unused imports, and apply all fixes in the file. |
| Formatting | The same layout as [`pelago fmt`](./formatter.md), for the whole file or for a selected range. |

## When it checks

Checking is debounced: the server checks the whole package 200 ms after the last edit. Syntax errors in the open file show at once, without waiting for that pause.

## Reliability

The server reads the disk once per edit, not once per request. A request that fails is answered with an error and the server keeps running. A request that takes more than one second is logged to standard error; in VS Code that is the Pelago channel of the Output panel.

## Limits

The check is not incremental: each time it runs it looks at the whole package. Measured on synthetic packages, it takes about 0.16 s at 500 files and about 2 s at 5000 files after typing stops. That is fast for small and medium projects.

## Using it from another editor

Start `pelago lsp` as the server for `.pel` files with no arguments. If your editor cannot find `pelago`, give it the full path to the executable.

## The VS Code extension

The extension starts the server and adds editor commands that run `pelago` in a task with a problem matcher, so errors link to the source.

| Command | What it does |
| --- | --- |
| Pelago: Run File | Runs the open file. Also the play button in the editor title bar. |
| Pelago: Build Executable | Builds a native executable. |
| Pelago: Check File or Folder | Type checks without running. |
| Pelago: Format Workspace | Formats every `.pel` file in the workspace. |
| Pelago: Run Test, Run All Tests | Run one test block (the code lens uses it) or every test of the workspace with [`pelago test`](./test.md). The tests also appear in the Testing view. |
| Pelago: Debug Test | Starts the [debugger](./debugger.md) on one test block. |
| Pelago: Show References | Opens the references view; the reference-count code lens uses it. |
| Pelago: Restart Language Server | Stops and starts the server again. |

The F5 key starts a debug session of type `pelago` ([Debugger](./debugger.md)), and the tasks of type `pelago` run `run`, `build`, `check`, `fmt` or `test` with a problem matcher. A status bar item shows the state of the server and can be hidden with `pelago.showStatusBar`. `pelago.serverPath` points at a `pelago` that is not on the PATH. See [Editors](../getting-started/editors.md) for installing it.
