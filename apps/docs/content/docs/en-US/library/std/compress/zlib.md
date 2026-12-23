---
title: std.compress.zlib
description: Reading and writing zlib data.
---

```text
import std.compress.zlib
```

```pelago
import std.compress.zlib
import { compress_error } = std.compress

fn main() -> void ! compress_error {
    const packed: [byte] = [120, 156, 203, 72, 205, 201, 201, 7, 0, 6, 44, 2, 21]
    print(zlib.decompress(packed, 1024)?)
}
```

```text
[104, 101, 108, 108, 111]
```

The Adler-32 at the end is checked. A stream made with a preset dictionary fails with `needDictionary` unless you give the same bytes to a decoder first, with `withDictionary!(bytes)`.

## Compressing

```pelago
import std.compress.zlib
import { compress_error, level } = std.compress

fn main() -> void ! compress_error {
    const data: [byte] = [104, 101, 108, 108, 111]
    const packed = zlib.compress(data, level.best)
    print(zlib.decompress(packed, 1024)?)
}
```

```text
[104, 101, 108, 108, 111]
```

`zlib.writer(inner, level)` and `zlib.encoder(level)` work as [on the overview](./index.md). Compressing with a preset dictionary is not built.
