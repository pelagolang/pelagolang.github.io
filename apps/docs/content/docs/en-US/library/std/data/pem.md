---
title: std.pem
description: The PEM text form of certificates and keys.
---

```text
import std.pem
```

`encode(label, bytes)` writes one block between `BEGIN` and `END` lines. `decode(text)` returns every block in the text, skipping what is outside them, or `none` when a block is broken.

```pelago
import std.pem

fn main() {
    const text = pem.encode("GREETING", "hello".bytes().toList())
    print(text)
    if pem.decode(text) is some(blocks) { print(blocks.len(), blocks[0].label) }
}
```

```text
-----BEGIN GREETING-----
aGVsbG8=
-----END GREETING-----

1 GREETING
```

Old encrypted keys with headers inside the block are not supported.
