---
title: Debugger
description: "pelago dap: the debug adapter that runs a program in the interpreter with breakpoints, stepping, the call stack and local variables."
---

`pelago dap` is a debug adapter. It speaks the Debug Adapter Protocol over standard input and output, so any editor with a DAP client can use it. The VS Code extension starts it for you; Zed has no debugger for Pelago yet.

The program runs in the IR interpreter, compiled without optimisation and with its source variables kept, so what you see is what you wrote. The adapter stops at a line when a breakpoint or a step says so, and waits for the editor.

## What it supports

| Feature | Notes |
| --- | --- |
| Breakpoints | On a line of your own code. Breakpoints set before the program starts are applied once it is compiled. |
| Stepping | Continue, step over, step into and step out. |
| Call stack | The frames of the stopped program, with their source positions. |
| Variables | The locals of the innermost frame, in the Locals scope. |
| Stop on entry | Stops at the first line of your code when asked. |
| Running a test | Debugs one `test` block instead of `main`. |
| Terminate | Ends the program from the editor. |

## Not yet

- Variables of frames other than the innermost one.
- `evaluate` (the debug console and watch expressions) and conditional breakpoints.
- Pause, and showing tasks as threads.
- Debugging native executables: only the interpreter is debugged.

A request for one of these answers with an error that says so; nothing else stops.

## Launch options

A launch configuration has the type `pelago` and these properties.

| Property | Meaning |
| --- | --- |
| `program` | A `.pel` file or a package folder. Required. In VS Code the default is `${file}`. |
| `args` | Arguments for `main`, as a list of strings. |
| `stopOnEntry` | `true` to stop at the first line. The default is `false`. |
| `test` | The label of one test block to run instead of `main`, such as `math: adds`. The labels are the ones `pelago test --list` prints. |

```json
{
  "version": "0.2.0",
  "configurations": [
    {
      "type": "pelago",
      "request": "launch",
      "name": "Debug current file",
      "program": "${file}",
      "stopOnEntry": false
    }
  ]
}
```

A compile error is reported in the debug console and the launch fails, so fix the errors first: `pelago check` shows the same ones.

## In VS Code

Install the extension (see [Editors](../getting-started/editors.md)), open a `.pel` file, set a breakpoint in the gutter and press F5. The default configuration debugs the open file. **Pelago: Debug Test** and the Testing view start the same adapter with `test` set.

## Related

[Testing](./test.md), [Language server](./language-server.md), [Command line](./cli.md)
