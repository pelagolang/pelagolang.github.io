---
title: std.der
description: Reading DER, the binary form of ASN.1.
---

```text
import std.der
```

`der.read(data, at, limit)` gives the element at `at` as three offsets into the same bytes, so nothing is copied. Only strict DER is accepted. `contents`, `smallInt` and `unsigned` take the value out.

```pelago
import std.der

fn main() {
    const data: [byte] = [0x30, 3, 2, 1, 5]
    if der.read(data, 0, data.len()) is some(seq) {
        if der.read(data, seq.body, seq.end) is some(n) { print(n.tag, der.smallInt(data, n) ?? -1) }
    }
}
```

```text
2 5
```
