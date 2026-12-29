---
title: std.process
description: "Run other programs, give them input, read their output and learn how they ended."
---

```text
import std.process
```

`std.process` runs other programs. There is no shell: each argument reaches the program exactly as written, so spaces, quotes and `*` mean nothing special.

## Run a program and keep its output

```pelago
import std.process

fn main() -> void ! io_error {
    const out = process.command("echo").arg("two words").arg("*").output()?
    print(out.status.success())
    print(out.text()?)
}
```

```text
true
two words *

```

This example is for Linux and macOS. On Windows `echo` belongs to the shell, so run `cmd` with the arguments `/c`, `echo` and the text.

## Describe the program

`process.command(program)` takes a path, or a name looked for in the folders of `PATH`. Each method gives a new `command`, so they chain.

| Method | Meaning |
| --- | --- |
| `arg(a)`, `args(list)` | Add arguments. |
| `env(name, value)` | Set a variable of the program's environment, which otherwise is a copy of this program's. |
| `removeEnv(name)`, `clearEnv()` | Leave one variable out, or start from an empty environment. |
| `dir(path)` | The folder the program starts in. |
| `input(text)` | Text the program reads as its input, which then ends. |
| `stdin(to)`, `stdout(to)`, `stderr(to)` | Where a standard stream leads: a `process.stream`. |

A `process.stream` is `inherit` (the same place as this program's, the default), `piped` (a pipe this program reads or writes), `discard` (nowhere) or, for `stderr`, `merge` (to where the output goes).

A started program gets these three streams and none of the files or connections this program has open. A zero byte in the program's name, an argument, a variable or the folder is an `invalid` error, because the system would cut the text there.

## Start it

| Method | Result | Notes |
| --- | --- | --- |
| `run()` | `process.exit_status ! io_error` | Wait for the program to end. |
| `output()` | `process.output ! io_error` | Wait, and keep what it wrote. Its input is the `input` text, or nothing. |
| `start()` | `process.child ! io_error` | Give a running program to talk to. |

A program that cannot be started is an `io_error` (`notFound` for one that does not exist). A program that runs and fails is not: look at the status.

An `exit_status` has `code` (`int?`), `signal` (`int?`, the signal that stopped it, on Linux and macOS) and `success()`, which is true for code 0. An `output` has `stdout` and `stderr` as bytes, `status`, and `text()` and `errorText()`, which give the same bytes as text or an `invalidUtf8` error.

## Talk to a running program

| Method | Meaning |
| --- | --- |
| `write!(text)` | Write to its input (`stdin(process.stream.piped)`). |
| `closeInput!()` | End its input. |
| `readLine!()` | The next line of its output, `none` at the end (`stdout(process.stream.piped)`). |
| `readAll!()`, `readErrors!()` | The rest of its output, or of its errors. |
| `wait!()` | End its input, wait for it to end and give the `exit_status`. |
| `kill!()` | Stop it at once. |

When a `child` goes away its pipes are closed and it is waited for, so none is left behind. It is not stopped: call `kill!` for that.

```pelago
import std.process

fn main() -> void ! io_error {
    var sort = process.command("sort").stdin(process.stream.piped).stdout(process.stream.piped).start()?
    sort.write!("pear\napple\n")?
    sort.closeInput!()
    print(sort.readAll!()?)
    const status = sort.wait!()?
    print(status.success())
}
```

```text
apple
pear

true
```

When a program both reads a lot and writes a lot, feeding and reading it through pipes from one thread can leave both sides waiting. `output` with `input` cannot: it goes through temporary files.

## Platforms

Linux (x86-64 and AArch64), macOS (AArch64), Windows (x86-64 and ARM64) and the interpreter. Running programs is refused during compile-time evaluation and in the sandbox. On Windows, arguments that `cmd` would read as commands are refused for `.bat` and `.cmd` files.

## Related

[std.env](./env.md), [std.signal](./signal.md), [std.io](../io/io.md)
