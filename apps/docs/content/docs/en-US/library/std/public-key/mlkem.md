---
title: std.mlkem
description: ML-KEM-768 post-quantum key agreement (FIPS 203).
---

```text
import std.mlkem
```

One side makes a key pair from 64 random bytes and sends the public key. The other calls `encapsulate` with 32 random bytes and sends back the ciphertext. Both then hold the same 32 bytes.

```pelago
import std.mlkem
import std.csprng

fn main() -> void ! io_error {
    var g = csprng.csrng.fromSystem()?
    if mlkem.keyPair(g.bytes!(64)) is some(keys) {
        if mlkem.encapsulate(keys.0, g.bytes!(32)) is some(sent) {
            if mlkem.decapsulate(keys.1, sent.0) is some(shared) { print(shared == sent.1) }
        }
    }
}
```

```text
true
```

A changed ciphertext is not an error: `decapsulate` gives an unrelated secret. TLS combines ML-KEM with [`std.x25519`](./x25519.md) rather than using it alone.
