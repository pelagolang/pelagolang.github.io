---
title: std.compress.gzip
description: Reading and writing gzip data.
---

```text
import std.compress.gzip
```

```pelago
import std.compress.gzip
import { compress_error } = std.compress

fn main() -> void ! compress_error {
    const packed: [byte] = [31, 139, 8, 0, 0, 0, 0, 0, 0, 3, 203, 72, 205, 201, 201, 7, 0, 134, 166, 16, 54,
        5, 0, 0, 0]
    print(gzip.decompress(packed, 1024)?)
}
```

```text
[104, 101, 108, 108, 111]
```

A file may hold several members one after another. `decompress` and `reader` give them all as one, as `gzip -d` does. The CRC-32 and length of each member are checked.

## Writing a file

```pelago
import std.io
import std.compress.gzip
import { level } = std.compress

fn pack(text: str) -> [byte] ! io_error {
    var w = gzip.writer(io.cursorNew(), level.balanced)
    io.writeAll(w!, text.bytes().toList()[..])?
    const done = w.finish!!()?
    ok(done.bytes())
}

fn main() -> void ! error {
    const packed = pack("hello")?
    print(gzip.decompress(packed, 1024)?)
}
```

```text
[104, 101, 108, 108, 111]
```

For a file, give the writer `fs.create(path)?` in place of the cursor. For bytes in memory, `gzip.compress(data, level)` does it in one call.

To set the header, use `gzip.writerWith(inner, level, header)`, with a `gzip.header` holding the fields described below.

## Reading a file

```pelago
import std.fs
import std.io
import std.compress.gzip

fn countLines(path: str) -> int ! io_error {
    var lines = io.bufReaderWith(gzip.reader(fs.open(path)?), 65536)
    var line = ""
    var n = 0
    while lines.readLineInto!(line!)? { n += 1 }
    ok(n)
}

fn main() {
    print(countLines("no-such-file.gz") is err(_))
}
```

```text
true
```

## The header

`gzip.decoder()` reads one member. After its header has been read, `header()` gives `modified` (seconds since 1970, or 0), `name` and `comment` (bytes, or `none`), `extra` and `os`. A name comes from whoever made the file: never use it as a path without checking it.
