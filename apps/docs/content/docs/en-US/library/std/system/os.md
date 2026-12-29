---
title: std.os
description: "The process: arguments, executable path, platform constants, exit status, process id and host name."
---

```text
import std.os
```

`std.os` is about the running program as the system sees it. Environment variables and the current directory are in [std.env](./env.md).

| Item | Result | Notes |
| --- | --- | --- |
| `main(args: [string])` | | `main` may declare a list of strings as its parameter. The first element is the program name. |
| `os.args()` | `[string]` | The same list, from anywhere in the program. |
| `os.executablePath()` | `string ! io_error` | The file the running program was started from. |
| `os.name`, `os.arch` | `str` | The system and processor the program was built for: `"linux"`, `"macos"` or `"windows"`; `"x86_64"` or `"aarch64"`. |
| `os.pathSeparator`, `os.lineEnding` | `str` | `/` and a newline on Linux and macOS; `\\` and a carriage return with a newline on Windows. |
| `os.success`, `os.failure` | `int` | The exit statuses `0` and `1`. |
| `os.exit(code)` | `never` | End the program at once with this status. |
| `os.abort()` | `never` | End the program as a crash. |
| `os.pid()` | `int` | The number the system gave this process. It stays the same for the whole run. |
| `os.hostname()` | `string ! io_error` | The name this machine calls itself, at most 64 bytes as the system keeps it. |
| `os.trimMemory()` | `int` | Give the pages of freed memory back to the system; returns the bytes given back. |
| `os.trimStack()` | `int` | Give back the unused stack below the running function; returns the bytes of address space advised. |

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

`os.args()` gives the same list to code that `main` did not pass it to. Arguments work in the interpreter and on Linux, Windows and macOS builds.

## The executable and the platform

```pelago
import std.os

fn main() -> void ! io_error {
    const path = os.executablePath()?
    print(path.len() > 0)
    print(os.name == "linux" || os.name == "macos" || os.name == "windows")
    print(os.arch == "x86_64" || os.arch == "aarch64")
    print(os.args().len() >= 0)
}
```

```text
true
true
true
true
```

The constants describe the target of the build, so a program cross-built for Windows reports `"windows"`. In the interpreter, `os.executablePath()` is the `pelago` program itself.

## Exiting

`os.exit(code)` ends the program at once. Standard output is flushed, but `defer` and `deinit` do not run, as with a panic, but without a message. The status is `0` to `255`, the range every system keeps whole. Any other value stops the program with `os.exit: the status must be 0 to 255`, because Linux and macOS would keep only the low byte and `os.exit(256)` would exit 0.

`os.exit` has the type `never`, so the compiler knows the code after it is not reached. Use the status to tell scripts whether the tool worked: 0 for success and non-zero for failure. Returning from `main` ends the program normally and runs cleanup; use `os.exit` only where that is not wanted.

`os.abort()` ends the program as a crash. On Linux and macOS it is killed by `SIGABRT`, so a debugger stops there and a core dump is written where the system writes them; a shell shows status 134. On Windows it ends with status 3. What was printed is written out first, and `defer` and `deinit` do not run. Under `pelago run --interp` the program just ends with that status.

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

## Trimming memory

A program frees memory long before the system takes it back: the allocator keeps freed blocks on lists for reuse, so the process stays as large as its peak. `os.trimMemory()` finds the parts of the allocator whose blocks are all free and gives them back to the system, and returns the size it gave back. On Linux these are 64 KiB spans: their pages are marked dead, and the allocator uses the spans again when it needs them. On Windows and macOS, which get the allocator written in Pelago, each block size has a region of its own, and a region is given back once every block in it is free. Memory reads as zero as always.

```pelago
import std.os

fn main() {
    var big: [[int]] = []
    for i of 0..100000 {
        var row: [int] = []
        row.push!(i)
        big.push!(row!!)
    }
    big = []
    print(os.trimMemory() >= 0)
}
```

```text
true
```

Call it after a burst, not in a loop: reusing a trimmed span costs page faults again, which is why nothing trims by itself. Nothing the program can see changes except how much memory the system counts for it. Only whole spans or regions come back, so blocks that share one with a live block stay. `os.trimStack()` does the same for the stack below the function that calls it; it returns the bytes of address space it advised, most of which were never touched.

`os.trimMemory()` works on Linux (x86-64 and AArch64), Windows and macOS. `os.trimStack()` works on the same platforms, for the program's own stack only, not that of a task or thread. In the interpreter both return 0. `--heap=pelago` on Linux, which is experimental, trims like Windows and macOS do.

## Not available yet

- Exit statuses beyond success and failure, and a typed OS error.

Signals are in [`std.signal`](./signal.md) and running other programs is in [`std.process`](./process.md).

## Related

[std.env](./env.md), [std.fs](../io/fs.md), [Errors](../../../guide/errors/index.md)
