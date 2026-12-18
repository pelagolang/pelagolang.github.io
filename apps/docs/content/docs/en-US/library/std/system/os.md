---
title: std.os
description: "The process: arguments, exit status, process id and host name."
---

```text
import std.os
```

`std.os` is about the running program as the system sees it. The arguments come from the parameter of `main`, not from a function. Environment variables and the current directory are in [std.env](./env.md).

| Item | Result | Notes |
| --- | --- | --- |
| `main(args: [string])` | | `main` may declare a list of strings as its parameter. The first element is the program name. |
| `os.exit(code)` | `never` | End the program at once with this status. |
| `os.pid()` | `int` | The number the system gave this process. It stays the same for the whole run. |
| `os.hostname()` | `string ! io_error` | The name this machine calls itself, at most 64 bytes as the system keeps it. |

## Arguments

```pelago exit
import std.os

fn main(args: [string]) {
    if args.len() < 2 {
        print("usage: greet <name>")
        os.exit(2)
    }
    print("hello, #(args[1])")
}
```

```text
usage: greet <name>
```

Arguments work in the interpreter and on Linux, Windows and macOS builds.

## Exiting

`os.exit(code)` ends the program at once. Standard output is flushed, but `defer` and `deinit` do not run, as with a panic, but without a message. The status is `0` to `255`, the range every system keeps whole. Any other value stops the program with `os.exit: the status must be 0 to 255`, because Linux and macOS would keep only the low byte and `os.exit(256)` would exit 0.

`os.exit` has the type `never`, so the compiler knows the code after it is not reached. Use the status to tell scripts whether the tool worked: 0 for success and non-zero for failure. Returning from `main` ends the program normally and runs cleanup; use `os.exit` only where that is not wanted.

## Process id and host name

```pelago
import std.os

fn main() -> void ! io_error {
    print(os.pid() > 0)
    const host = os.hostname()?
    print(host.len() > 0)
}
```

```text
true
true
```

`pid` and `hostname` work on Linux, Windows and macOS (Apple silicon); a target without the call answers `hostname` with an `io_error` of kind `other`.

## Not available yet

- `os.args()` as a function, the executable path.
- Platform constants such as the operating system, the architecture, the path separator and the line ending.
- Signals, `abort`, exit-code constants and a typed OS error.
- Running other programs (`std.process`: spawn, pipes, wait, kill).

## Related

[std.env](./env.md), [std.fs](../io/fs.md), [Errors](../../../guide/errors.md)
