---
title: std.aes
description: AES in counter mode and as AES-GCM.
---

```text
import std.aes
```

`aes.seal(key, nonce, plain, aad)` is AES-GCM with a 16, 24 or 32-byte key and a 12-byte nonce. It gives the ciphertext followed by a 16-byte tag. `aes.open(key, nonce, sealed, aad)` gives the plain bytes, or `none` when the tag does not match.

```pelago
import std.aes

fn main() {
    var key: [byte] = []
    for i of 0..32 { key.push!(7) }
    var nonce: [byte] = []
    for i of 0..12 { nonce.push!(1) }
    const sealed = aes.seal(key, nonce, "hello".bytes().toList(), [])
    print(sealed.len(), aes.open(key, nonce, sealed, []) != none)
}
```

```text
21 true
```

Never use one nonce twice with the same key.

There is no lookup table, so the running time does not depend on the key. The code is plain Pelago and does not use the processor's AES instructions, so it is much slower than code that does.
