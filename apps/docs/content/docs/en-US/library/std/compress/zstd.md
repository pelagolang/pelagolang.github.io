---
title: std.compress.zstd
description: Reading Zstandard data.
---

```text
import std.compress.zstd
```

```pelago
import std.compress.zstd
import { compress_error } = std.compress

fn main() -> void ! compress_error {
    const packed: [byte] = [40, 181, 47, 253, 32, 5, 41, 0, 0, 104, 101, 108, 108, 111]
    print(zstd.decompress(packed, 1024)?)
}
```

```text
[104, 101, 108, 108, 111]
```

It has `decompress`, `reader` and `decoder`, which work [as for the other formats](./index.md). Writing Zstandard is not built yet.

- Frames that follow one another are read as one stream, and skippable frames are skipped.
- A declared content size and a content checksum are checked when the frame has them.
- Dictionaries are not supported: a frame that names one fails with `needDictionary`.

## The window

A frame says how far back it may refer, and a decoder keeps that much output. The limit is 8 MiB, the most HTTP allows. A frame that asks for more fails with `tooLarge`. A file made with `zstd --long` needs a higher limit, set on a decoder with `windowLimit!(bytes)`, up to 128 MiB.

## The size

`contentSize()` on a decoder gives the size the current frame declares, once its header has been read, or `none`.
