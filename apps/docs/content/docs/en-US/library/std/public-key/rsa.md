---
title: std.rsa
description: Checking RSA signatures, and signing with PSS.
---

```text
import std.rsa
```

Every number is big-endian bytes, keys have 2048 to 8192 bits, and the length of a digest (32, 48 or 64 bytes) says which SHA-2 made it.

| Function | Gives |
| --- | --- |
| `verifyPkcs1(n, e, digest, signature)` | Whether a PKCS #1 v1.5 signature is right. |
| `verifyPss(n, e, digest, signature)` | Whether a PSS signature is right, with a salt as long as the digest. |
| `verifyPssSalt(n, e, digest, signature, saltLength)` | The same with another salt length, which some certificates use. |
| `signPss(key, digest, entropy)` | A PSS signature, or `none`. `entropy` is at least 32 fresh random bytes. |

A private key is an `rsa.privateKey` with the fields `n`, `e`, `p`, `q`, `dp`, `dq` and `qinv`; its private parts are wiped when it is dropped. Signing takes the same steps for every key of a size, is blinded and checks its own result.

```pelago
import std.rsa

fn main() {
    const nothing: [byte] = []
    print(rsa.verifyPss(nothing, nothing, nothing, nothing))
}
```

```text
false
```

This code is new and nobody independent has reviewed it.
