---
title: Error types
description: "parse_error, io_error, io_kind and the shared error type: what they hold and where they are returned."
---

## `parse_error`

A failed text-to-number conversion, with a `message: string`. It is `show`, and prints its message. Returned by `parseInt`, `parseFloat` and the other float parsers, and by `json.parse`, `regex.compile` and `big.parse` in `std`.

```pelago
fn main() {
    switch "4x".parseInt() {
        case ok(v): print(v)
        case err(e): print(e.message)
    }
}
```

```text
bad digit at position 1
```

## `io_error` and `io_kind`

A failed file or stream operation. `io_error` has a `kind: io_kind` for the cases a program tells apart, and a `message` for the person (it names the path when there is one). `code` is the operating system's error number, `0` when there is none (for example `invalidUtf8`). `io_kind` is an enum of sixteen cases:

| Kind | Meaning | Linux and macOS error number |
| --- | --- | --- |
| `notFound` | No such file or directory. | 2 |
| `denied` | Permission denied. | 1, 13 |
| `alreadyExists` | The path already exists. | 17 |
| `notDirectory` | A path part that must be a directory is not. | 20 |
| `isDirectory` | A directory where a file was expected. | 21 |
| `invalid` | An invalid argument, such as a path with a zero byte. | 22 |
| `invalidUtf8` | A text read found bytes that are not valid UTF-8. | none |
| `invalidData` | The data is damaged, such as a bad compressed stream. | none |
| `unexpectedEof` | The input ended before the operation was complete. | none |
| `writeZero` | The sink accepted no bytes. | none |
| `outOfSpace` | No space left on the device. | 28 |
| `brokenPipe` | The other end of a pipe is gone. | 32 |
| `interrupted` | The call was interrupted. | 4 |
| `wouldBlock` | The call would have to wait. | 11 (Linux), 35 (macOS) |
| `timedOut` | The operation timed out. | 110 (Linux), 60 (macOS) |
| `other` | Anything else; `code` holds the number. | other |

The message reads as the verb, the name and the reason: ``opening /nonexistent: no such file or directory``. Match on `kind` to react, and print `message` to tell a person.

```pelago
import std.fs

fn main() {
    switch fs.readText("/nonexistent") {
        case ok(t): print(t)
        case err(e): print("#(e.kind) #(e.message)")
    }
}
```

```text
notFound opening /nonexistent: no such file or directory
```

## `error`

The shared error type that `context` produces: a message made of the context text, a colon and the original error. Use it as the error type of a function whose callers only report problems: `fn load(t: str) -> int ! error`.

## Making your own

Any type can be an error type: a string, a struct, or an enum with data. Implement `show` so it can be printed; implement the `converts` interface to let `?` turn it into another error type.

## Related

[`result`](./result.md), [Interfaces](../interfaces/index.md), [`std.fs`](../../std/io/fs.md)
