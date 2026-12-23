---
title: std.signal
description: "Be told of Ctrl-C and termination requests, and send signals."
---

```text
import std.signal
```

A program is normally stopped when the system asks it to (Ctrl-C, a termination request). After `signal.notify` it is told instead, and decides what to do. No code of yours runs inside a signal handler: you ask whether one has come.

```pelago frag
import std.signal

fn main() -> void ! io_error {
    var stop = signal.notify([signal.kind.interrupt, signal.kind.terminate])?
    print("press Ctrl-C to stop")
    const got = stop.recv!()?
    print("stopping")
}
```

## Functions

| Function | Result | Notes |
| --- | --- | --- |
| `signal.notify(kinds)` | `signal.listener ! io_error` | Take these signals from now on. |
| `listener.tryRecv!()` | `signal.kind? ! io_error` | A signal that has come, or `none` at once. |
| `listener.recv!()` | `signal.kind ! io_error` | Wait for one. It looks every 10 milliseconds. |
| `signal.send(pid, kind)` | `void ! io_error` | Send a signal to a process. `os.pid()` gives your own. |

A `signal.kind` is `interrupt`, `terminate`, `hangup`, `user1` or `user2`. Several of one kind that arrive before they are taken may be told as one.

## Call it early

Call `notify` before `workers(n)`, so that the threads made afterwards leave the signals to it. Linux refuses with an error when threads already run.

```pelago
import std.signal
import std.os

fn main() -> void ! io_error {
    var got = signal.notify([signal.kind.terminate])?
    print(got.tryRecv!()? is none)
    signal.send(os.pid(), signal.kind.terminate)?
    const k = got.recv!()?
    print(k is signal.kind.terminate)
}
```

```text
true
true
```

## Platforms

Linux (x86-64 and AArch64), macOS (AArch64), Windows (x86-64 and ARM64) and the interpreter. Windows has `interrupt` (Ctrl-C) and `terminate` (Ctrl-Break, or closing the window, which gives only a few seconds) and no others, and `send` reaches only the program itself there.

## Related

[std.os](./os.md), [std.process](./process.md)
