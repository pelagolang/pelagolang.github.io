---
title: std.os
description: "The process: arguments and exit status."
---

```text
import std.os
```

**This module is small on purpose for now.** `std.os` has one function, `os.exit`. The arguments come from the `main` parameter, not from a function. These are not available yet:

- `os.args()` as a function, the process id, the current directory and changing it, the home and temporary directories, the executable path and the host name.
- Platform constants such as the operating system, the architecture, the path separator and the line ending.
- Signals, `abort`, exit-code constants and a typed OS error.
- Running other programs (`std.process`: spawn, pipes, wait, kill).

Environment variables are in [std.env](./env.md) and are a read-only snapshot taken at start-up.

| Item | Notes |
| --- | --- |
| `main(args: [string])` | `main` may declare a list of strings as its parameter. The first element is the program name. Works in the interpreter and on Linux, Windows and macOS builds. |
| `os.trimMemory()` | Give the pages of freed memory back to the system and return how many bytes that was. For a program that holds on for a long time after a burst of work. Works on Linux x86-64 today; elsewhere it returns 0 and changes nothing. |
| `os.trimStack()` | Give back the pages of the stack below the running function, which a deep call that has returned leaves behind. Returns the bytes of address space it advised, most of which were never touched. 0 where it cannot (a task's stack, other targets). |
| `os.exit(code)` | End the program at once with this status, `0` to `255`. Standard output is flushed, but `deinit` does not run. Any other value stops the program with the message `os.exit: the status must be 0 to 255`, because Linux and macOS would keep only the low byte (`os.exit(256)` would exit 0). |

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

`os.exit` has the type `never`, so the compiler knows the code after it is not reached. Use the exit status to tell scripts whether your tool succeeded: 0 for success and non-zero for failure.

## Trimming memory

A program frees memory long before the system takes it back: the allocator keeps freed blocks on lists for reuse, so the process stays as large as its peak. `os.trimMemory()` finds the 64 KiB spans of the allocator whose blocks are all free, tells the system their pages are dead, and returns the size it gave back. The allocator uses those spans again when it needs them, and the memory reads as zero as always.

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

Call it after a burst, not in a loop: reusing a trimmed span costs page faults again, which is why nothing trims by itself. Nothing the program can see changes except how much memory the system counts for it. Only whole spans come back, so blocks that share a span with a live block stay. It returns 0 in the interpreter and on targets where it is not built yet (AArch64, Windows, macOS).
