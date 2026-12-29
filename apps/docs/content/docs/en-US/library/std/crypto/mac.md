---
title: std.mac
description: HMAC over any hasher, AES-CMAC and GMAC.
---

```text
import std.mac
```

HMAC (RFC 2104, FIPS 198-1) works over any [`hasher`](../hashes/hash.md). Pass a new hasher of the kind you want, for example `sha256.new()`. A key longer than the hash's block is hashed first, and a shorter one is zero padded, as the standard says. It is checked against the RFC 4231 vectors and Python's `hmac`.

| Function | Result | Notes |
| --- | --- | --- |
| `mac.sign(h, key, msg)` | `[byte]` | The HMAC of `msg` under `key`, with the hash kind of `h`. |
| `mac.verify(h, key, msg, tag)` | `bool` | True when `tag` is the HMAC of `msg`. It compares in constant time. |
| `mac.start(h, key)` | `hmac` | A streaming HMAC: feed it with `update!(data)` and read the tag with `finish()`. |

```pelago
import std.hash
import std.mac
import std.sha2
import { sha256, sha512 } = std.sha2

fn main() {
    const key = "key".bytes().toList()
    const msg = "message".bytes().toList()
    const tag = mac.sign(sha256.new(), key, msg)
    print(hash.hex(tag))
    print(mac.verify(sha256.new(), key, msg, tag), mac.verify(sha256.new(), key, "other".bytes().toList(), tag))
    var m = mac.start(sha256.new(), key)
    m.update!("mess".bytes().toList())
    m.update!("age".bytes().toList())
    print(hash.equalConstTime(m.finish(), tag))
}
```

```text
6e9ef29b75fffc5b7abae527d58fdadb2fe42e7219011976917343065f58ed4a
true false
true
```

Always check a tag with `verify` (or `hash.equalConstTime`), never with `==`.

## AES-CMAC and GMAC

These are built on AES rather than on a hash. The key is 16, 24 or 32 bytes and the tag is 16 bytes.

| Function | Result | Notes |
| --- | --- | --- |
| `mac.cmac(key, msg)` | `[byte]` | AES-CMAC (RFC 4493, SP 800-38B). |
| `mac.verifyCmac(key, msg, tag)` | `bool` | Compares in constant time. |
| `mac.gmac(key, nonce, msg)` | `[byte]` | GMAC (SP 800-38D): AES-GCM with nothing to encrypt. |
| `mac.verifyGmac(key, nonce, msg, tag)` | `bool` | Compares in constant time. |

A GMAC `nonce` is 12 bytes and **must never repeat under one key**, or tags can be forged. If you cannot guarantee that, use `cmac` or HMAC.

```pelago
import std.hash
import std.mac

fn main() {
    const key = "0123456789abcdef".bytes().toList()
    const msg = "message".bytes().toList()
    const tag = mac.cmac(key, msg)
    print(tag.len(), mac.verifyCmac(key, msg, tag))
}
```

```text
16 true
```

## Other keyed hashes

Some hashes have a keyed mode built in, so they need no HMAC: [KMAC](../hashes/sha3.md#cshake-and-kmac), keyed [BLAKE2](../hashes/blake2.md) and keyed [BLAKE3](../hashes/blake3.md). [Poly1305](./poly1305.md) is a separate one-time MAC.
