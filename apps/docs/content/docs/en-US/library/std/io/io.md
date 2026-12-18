---
title: std.io
description: "Standard input and error, the file type, UTF-8 checking and how I/O errors are built."
---

```text
import std.io
```

Standard output is `print`, which is always available. `std.io` adds the other two standard streams.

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
| `write!(text)` | `void ! io_error` | Writes all of the text. Not buffered: build the text first, then write it once. |
| `sync()` | `void ! io_error` | Waits until the system has written the file's content to the storage device (`fsync`). On a target without the call yet (Windows) it is an `io_error` of kind `other` with code 0. |

The module-level `io.readLine`, `io.readAll` and `io.readBytes` are the same methods on standard input.

## Building an error

`io.failure(code, verb, name)` and `io.failureOs(code, verb, name)` make the `io_error` for a negative code from the operating system layer, for library code that wraps a system call. `verb` and `name` say what was being done to what (`"opening"`, `"a.txt"`). Programs rarely need them: they receive the finished error. The kinds and their error numbers are in [Error types](../../core/options/errors.md#io_error-and-io_kind).

## Related

[std.fs](./fs.md), [Errors without exceptions](../../../guide/errors.md), [Error types](../../core/options/errors.md)
