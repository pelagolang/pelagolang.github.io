---
title: Readers and writers
description: "The reader, writer and seeker interfaces, and the functions that work on any of them."
---

```text
import std.io
```

`reader`, `writer` and `seeker` are interfaces. An `io.file`, the [standard stream handles](./io.md#standard-stream-handles), a [`cursor`](./cursor.md) and the [buffered wrappers](./buffered.md) all implement them, so code written over them works on any.

| Interface | Method | Notes |
| --- | --- | --- |
| `reader` | `read(inout self, buf!: [byte..]) -> int ! io_error` | Fills part of the window and gives the count; 0 means the end. |
| `writer` | `write(inout self, data: [byte..]) -> int ! io_error` | Takes part of the bytes and gives the count. |
| `writer` | `flush(inout self) -> void ! io_error` | Pushes buffered bytes on. |
| `seeker` | `seek(inout self, to: seek_from) -> int ! io_error` | Moves the position (`start`, `end` or `current` plus an offset) and gives the new one. |

## Functions over any reader or writer

| Function | Result | Notes |
| --- | --- | --- |
| `io.readExact(r!, buf!)` | `void ! io_error` | Fills the whole window, or fails with `unexpectedEof`. |
| `io.readToEnd(r!)` | `[byte] ! io_error` | Everything left, as bytes. |
| `io.readText(r!)` | `string ! io_error` | Everything left, as checked UTF-8 text. |
| `io.writeAll(w!, data)` | `void ! io_error` | Loops until all the bytes are written. |
| `io.writeText(w!, text)` | `void ! io_error` | The same for text. |
| `io.copyAll(r!, w!)` | `int ! io_error` | Copies until the reader ends and gives the byte count. |

## Small readers and writers

| Value | Notes |
| --- | --- |
| `io.empty()` | A reader with nothing in it. |
| `io.discard()` | A writer that takes everything and keeps nothing. |
| `io.repeat(b)` | A reader that never ends and always gives the byte `b`. |
| `io.take(reader, n)` | The first `n` bytes of another reader, then the end. It takes the reader over. |

```pelago
import std.io

fn main() -> void ! io_error {
    var src = io.cursorText("hello")
    var dst = io.cursorNew()
    const n = io.copyAll(src!, dst!)?
    print(n)
    print(dst.text()?)
}
```

```text
5
hello
```

## Writing your own

Implement the interface for a `struct`, and every function above works on it:

```pelago
import std.io

struct counter { n: int }

impl io.writer for counter {
    fn write(inout self, data: [byte..]) -> int ! io_error {
        self.n += data.len()
        ok(data.len())
    }
    fn flush(inout self) -> void ! io_error {}
}

fn main() -> void ! io_error {
    var c = counter { n: 0 }
    io.writeText(c!, "hello")?
    print(c.n)
}
```

```text
5
```
