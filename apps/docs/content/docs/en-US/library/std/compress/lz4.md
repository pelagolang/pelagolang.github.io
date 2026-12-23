---
title: std.compress.lz4
description: Reading and writing LZ4.
---

```text
import std.compress.lz4
```

```pelago
import std.compress.lz4
import { compress_error, level } = std.compress

fn main() -> void ! compress_error {
    const data: [byte] = [104, 101, 108, 108, 111]
    const packed = lz4.compress(data, level.fast)
    print(lz4.decompress(packed, 1024)?)
}
```

```text
[104, 101, 108, 108, 111]
```

`compress`, `decompress`, `reader`, `writer`, `encoder` and `decoder` work [as for the other formats](./index.md). They use the LZ4 frame format, the one the `lz4` tool reads and writes.

- Writing gives independent 64 KiB blocks with a content checksum.
- `store` does not compress, `fast` and `balanced` are the same, and `best` searches longer for a smaller result.
- Reading takes every block size, linked blocks, checksums and content sizes, reads frames that follow one another as one stream and skips skippable frames.
- Dictionaries and the old legacy format are not supported.

## Bare blocks

Some file formats store a block with no frame around it. It has no length or checksum of its own, so you give the limit.

```pelago
import std.compress.lz4
import { compress_error, level } = std.compress

fn main() -> void ! compress_error {
    const data: [byte] = [104, 101, 108, 108, 111]
    const block = lz4.compressBlock(data, level.best)
    print(lz4.decompressBlock(block, 1024)?)
}
```

```text
[104, 101, 108, 108, 111]
```
