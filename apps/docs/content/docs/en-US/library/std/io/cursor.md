---
title: cursor
description: "A byte buffer in memory with a position, used like a file."
---

```text
import std.io
```

`io.cursor` is a growing byte buffer with a position. It is a `reader`, a `writer` and a `seeker`, so it stands in for a file in tests and in code written over the [interfaces](./readers-writers.md).

| Function or method | Result | Notes |
| --- | --- | --- |
| `io.cursorNew()` | `cursor` | Empty, at 0. |
| `io.cursorText(text)` | `cursor` | Holds the bytes of the text. |
| `io.cursorOf(bytes)` | `cursor` | Holds a copy of the bytes. |
| `bytes()` | `[byte]` | The whole content, whatever the position. |
| `text()` | `string ! io_error` | The content as text; `invalidUtf8` when it is not. |
| `position()` | `int` | The current position. |

Reading at the end gives 0. Writing at the end grows it. Writing after a seek past the end fills the gap with zero bytes. A seek to a negative position is an `invalid` error.

```pelago
import std.io

fn main() -> void ! io_error {
    var c = io.cursorNew()
    io.writeText(c!, "abcdef")?
    c.seek!(io.seek_from.start(2))?
    io.writeText(c!, "XY")?
    print(c.text()?)
}
```

```text
abXYef
```
