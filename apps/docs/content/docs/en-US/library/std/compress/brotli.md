---
title: std.compress.brotli
description: Reading Brotli, the br coding of HTTP.
---

```text
import std.compress.brotli
```

```pelago
import std.compress.brotli
import { compress_error } = std.compress

fn main() -> void ! compress_error {
    const data: [byte] = [11, 2, 128, 104, 101, 108, 108, 111, 3]
    print(brotli.decompress(data, 1024)?)
}
```

```text
[104, 101, 108, 108, 111]
```

`decompress`, `reader` and `decoder` work [as for the other formats](./index.md). There is no `compress`: writing Brotli is not supported.

- A Brotli stream has no magic number and no checksum. Damage is found only where it breaks the format, so a changed byte can give wrong output with no error.
- Windows up to 16 MiB are accepted. `decoder.windowLimit!(bytes)` lowers that.
- The non-standard large window of the `brotli` tool is not supported.
- A program that imports this module carries the format's 120 KB dictionary.
