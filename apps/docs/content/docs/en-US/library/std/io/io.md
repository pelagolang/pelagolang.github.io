---
title: std.io
description: "Standard streams and their handles, the file type, seeking, UTF-8 checking and how I/O errors are built."
---

```text
import std.io
```

Standard output is `print`, which is always available. `std.io` adds standard input and error, handles for all three streams that work with the [reader and writer interfaces](./readers-writers.md), and the `file` type. Buffering is in [Buffered readers and writers](./buffered.md); in-memory bytes in [`cursor`](./cursor.md).

| Function | Result | Notes |
| --- | --- | --- |
| `io.eprint(text)` | | Write to standard error. |
| `io.eprintln(text)` | | Write a line to standard error. |
| `io.readAll()` | `string ! io_error` | Read standard input until it ends; `invalidUtf8` when it is not text (use `io.readBytes()` for raw data). |
| `io.readBytes()` | `[byte] ! io_error` | Read standard input until it ends, as raw bytes with no text check. |
| `io.readLine()` | `string? ! io_error` | The next line without its ending, `none` at the end of input, or the error that stopped the read (`invalidUtf8` for a line that is not text). |

Standard output is flushed before anything is written to standard error, so the two streams appear in the order your program wrote them.

```pelago
import std.io

fn main() {
    io.eprintln("reading...")
    var lines = 0
    var running = true
    while running {
        switch io.readLine() {
            case ok(some(_)): lines++
            case ok(none): running = false
            case err(e): print(e)
                running = false
        }
    }
    print("#lines lines")
}
```

Run it with input piped in:

```sh
printf 'a\nb\nc\n' | pelago run count.pel
```

```text
3 lines
```

## UTF-8 and bytes

Text reads are checked. `readLine` and `readAll` return an `io_error` of kind `invalidUtf8` when the bytes are not well-formed UTF-8: stray or missing continuation bytes, overlong forms, surrogates and anything above U+10FFFF are all rejected. `readBytes` does no check, so use it for binary data.

A failed read is an error, never the end of the input: `readLine` gives `none` only when the input really ended. A last line with no line ending still counts as a line, and both `\n` and `\r\n` are removed.

## The file type

`io.file` is a byte source or sink: standard input, or a file from [`fs.open`](./fs.md), `fs.create` or `fs.append`. It is an owned value whose descriptor is closed when it goes out of scope, so there is no `close` to forget. Reading goes through a 4096-byte buffer, so `readLine` costs one system call per few thousand bytes, not one per byte.

| Method | Result | Notes |
| --- | --- | --- |
| `readLine!()` | `string? ! io_error` | As `io.readLine`, for this file. |
| `readAll!()` | `string ! io_error` | The rest, as checked text. |
| `readBytes!()` | `[byte] ! io_error` | The rest, as bytes. |
| `writeText!(text)` | `void ! io_error` | Writes all of the text. Not buffered: build the text first, then write it once, or put a [`buf_writer`](./buffered.md) in front. |
| `seek!(io.seek_from.start(n))` | `int ! io_error` | Moves the position (`start(n)`, `end(n)`, `current(n)`; a negative offset goes back) and gives the new position. Bytes read ahead are given up. A terminal or pipe has no position and gives an error. |
| `position!()` | `int ! io_error` | The position, counted from the start. |
| `len!()` | `int ! io_error` | The size in bytes; the position stays. |
| `setLen!(n)` | `void ! io_error` | Cuts the file to `n` bytes or extends it with zeros; the position stays. |
| `isTerminal()` | `bool` | Whether the descriptor is a terminal. |
| `sync()` | `void ! io_error` | Waits until the system has written the file's content to the storage device (`fsync`). `FlushFileBuffers` on Windows, which needs a handle opened for writing. |

The module-level `io.readLine`, `io.readAll` and `io.readBytes` are the same methods on standard input. `setLen` on Windows needs a handle that is not append-only (use `fs.create` or [`fs.openWith`](./fs.md#open-with-options)).

## Standard stream handles

`io.stdin()`, `io.stdout()` and `io.stderr()` give values that implement `reader` or `writer`, so the same code works on a file, a socket-like stream or the console.

| Handle | Implements | Notes |
| --- | --- | --- |
| `io.stdin()` | `reader` | Shares the buffer of `io.readLine` and `io.readAll`: mix them freely. |
| `io.stdout()` | `writer` | Writes into the buffer `print` uses, so output stays in order and small writes cost no system call each. `flush` pushes it out. |
| `io.stderr()` | `writer` | Not buffered. Standard output is flushed first. |

Each also has `isTerminal()`; `io.stdinIsTerminal()` is the short form for input.

```pelago
import std.io

fn main() -> void ! io_error {
    var out = io.stdout()
    io.writeText(out!, "one ")?
    print("two")
    io.writeText(out!, "three\n")?
    out.flush!()?
}
```

```text
one two
three
```

## How output reaches the screen or a pipe

- `print` and `io.stdout()` share one buffer. On a terminal each print is written at once; into a file or a pipe the bytes are gathered and written in large pieces, and at exit.
- Nothing translates line endings: `\n` is written as `\n` on every system. `io.lineEnding` is `\r\n` on Windows and `\n` elsewhere, for files that should follow the local habit.
- On Linux and macOS, writing into a pipe whose reader has gone (`program | head -1`) ends the program quietly, as other command line tools do.

## Windows console

While a program runs, the console's output code page is UTF-8, so non-ASCII text shows as written; the old code page is put back at exit (a program that is killed leaves it as UTF-8). Typed input is a limit for now: non-ASCII characters typed into a console reach the program in the console's own code page, so `readLine` reports `invalidUtf8`. Input from a file or a pipe is read as it is.

## Building an error

`io.failure(code, verb, name)` and `io.failureOs(code, verb, name)` make the `io_error` for a negative code from the operating system layer, for library code that wraps a system call. `verb` and `name` say what was being done to what (`"opening"`, `"a.txt"`). Programs rarely need them: they receive the finished error. The kinds and their error numbers are in [Error types](../../core/options/errors.md#io_error-and-io_kind).

## Related

[std.fs](./fs.md), [Errors without exceptions](../../../guide/errors.md), [Error types](../../core/options/errors.md)
