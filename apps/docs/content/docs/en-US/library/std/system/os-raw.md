---
title: std.os.linux, std.os.macos, std.os.windows
description: "Raw system calls on Linux and macOS and a few kernel32 functions on Windows, for what the rest of std does not offer."
---

These modules are the way below the portable `std`. Each is empty on the other systems, so import them inside `meta if target.os == ...` in a program that is built for more than one.

## Linux and macOS

```text
import std.os.linux

fn main() {
    const pid = unsafe { linux.syscall0(linux.sysGetpid) }
    print(pid)
}
```

`syscall0` to `syscall6` make the system call with the given number and that many arguments. They give what the kernel gives: 0 or more, or a negated error number, on both systems. A pointer is passed as its address (`rtAddrInt`). The module has constants (`sysRead`, `sysWrite`, `sysMmap`, ...) for common calls, with the numbers of the architecture the program is built for. Every call is `unsafe`: nothing checks the number or the arguments.

Apple does not promise that macOS system call numbers stay. Prefer `std`, or a function of the system library declared with [`ext "C" fn`](../../../reference/declarations/foreign-functions.md), where one does the job.

The interpreter cannot make system calls and gives -3.

## Windows

Windows has no stable system call numbers, so `std.os.windows` declares ordinary foreign functions of `kernel32.dll`: `processId`, `threadId`, `lastError`, `tickCount`, `sleepMillis`, `stdHandle` and `closeHandle`. Declare any other one yourself with `@link("kernel32")` and `ext "C" fn`.
