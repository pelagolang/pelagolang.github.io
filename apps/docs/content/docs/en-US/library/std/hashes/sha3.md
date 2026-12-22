---
title: std.sha3
description: SHA3-224/256/384/512, SHAKE128 and SHAKE256, and the original Keccak.
---

```text
import std.hash
import std.sha3
import { keccak } = std.sha3
```

SHA-3 (FIPS 202) is built on the Keccak sponge. Each variant is a [`hasher`](./hash.md), so `update!`, `finish`, `digest` and `hex` work as they do for [SHA-2](./sha2.md).

| Make one | What it is | Digest |
| --- | --- | --- |
| `keccak.sha3(224)` | SHA3-224 | 28 bytes |
| `keccak.sha3(256)` | SHA3-256 | 32 bytes |
| `keccak.sha3(384)` | SHA3-384 | 48 bytes |
| `keccak.sha3(512)` | SHA3-512 | 64 bytes |
| `keccak.original(256)` or `(512)` | Keccak-256 or Keccak-512 with the original padding, the one Ethereum uses | 32 or 64 bytes |
| `keccak.shake(128, n)` or `(256, n)` | SHAKE128 or SHAKE256, an extendable-output function; `n` is the default digest length | `n` bytes |

SHA3-256 and Keccak-256 differ only in the padding byte, so they give different digests for the same input.

A SHAKE can give you as many bytes as you ask for. Call `squeeze(n)` after feeding it data. The state is a plain value, so `squeeze` and `finish` work on a copy: the hasher stays usable, and each `squeeze` starts from the beginning of the output.

```pelago
import std.hash
import std.sha3
import { keccak } = std.sha3

fn main() {
    print(hash.hex(hash.digestText(keccak.sha3(256), "abc")))
    print(hash.hex(hash.digestText(keccak.original(256), "abc")))
    var x = keccak.shake(128, 32)
    x.update!("abc".bytes().toList())
    print(hash.hex(x.squeeze(40)))
}
```

```text
3a985da74fe225b2045c172d6bd390bd855f086e3e9d525b46bfe24511431532
4e03657aea45a94fc7d47ba826c8d667c0d1e6e33a64a036ec44f58fa12d6c45
5881092dd818bf5cf8a3ddb793fbcba74097d5c526a6d35f97b83351940f2cc844c50af32acd3f2c
```

Only `^`, `&`, `~` and rotations touch the data, with no table lookup or branch that depends on it, so the time does not depend on what is hashed. Every digest is checked against Python's `hashlib`.

## cSHAKE and KMAC

From NIST SP 800-185.

- `keccak.cshake(strength, size, name, custom)` is SHAKE with a function name and a customisation string, so the same input gives unrelated outputs in different uses. With an empty `name` and `custom` it is plain SHAKE.
- `keccak.kmac(strength, size, key, custom)` is a keyed MAC with a key of any length. `size` is part of the result: a different size gives an unrelated tag.
- `keccak.kmacXof(strength, size, key, custom)` is the same, but the length is not mixed in, so `squeeze(n)` gives a stream where a shorter output is the start of a longer one.

```pelago
import std.hash
import std.sha3
import { keccak } = std.sha3

fn main() {
    const key = "secret".bytes().toList()
    var k = keccak.kmac(256, 32, key, "my app".bytes().toList())
    k.update!("message".bytes().toList())
    print(hash.hex(k.finish()))
    var c = keccak.cshake(128, 16, [], "my app".bytes().toList())
    c.update!("message".bytes().toList())
    print(hash.hex(c.finish()))
}
```

```text
1ae2bd0a7bba4a5a5e113e5dd432ed53f6f5a5f0c55f1c8c34df668958c738a2
6c584ed226bf0a8290fc647ea2016572
```

Both match the NIST sample values.

## TupleHash and ParallelHash

Also from NIST SP 800-185. Both take `strength` 128 or 256, an output `size` in bytes and a customisation string.

- `sha3.tupleHash(strength, size, parts, custom)` hashes a list of byte strings so that the borders between them count: `["ab", "c"]` and `["a", "bc"]` differ.
- `sha3.parallelHash(strength, size, data, blockSize, custom)` hashes the data in blocks and then hashes the block digests. The block size is part of the result. The blocks are computed one after another for now.
- `tupleHashXof` and `parallelHashXof` give a longer output that starts with the shorter one.

```pelago
import std.hash
import std.sha3

fn main() {
    const ab = "ab".bytes().toList()
    const c = "c".bytes().toList()
    const a = "a".bytes().toList()
    const bc = "bc".bytes().toList()
    print(hash.hex(sha3.tupleHash(128, 16, [ab, c], [])))
    print(hash.hex(sha3.tupleHash(128, 16, [a, bc], [])))
    print(hash.hex(sha3.parallelHash(128, 16, "abcdefgh".bytes().toList(), 4, [])))
}
```

```text
a635f0f1eee6aabd4f001c1895dcb195
69eb32f82ce6f610e0961db55e727916
e5bf334688f6fd9cf24dbae29df8acb2
```

## KangarooTwelve

`sha3.kangarooTwelve(data, custom, size)` is KT128 from RFC 9861: 128-bit security, any output length, and about half the work of SHAKE128 because it uses 12 Keccak rounds instead of 24. Data over 8192 bytes is hashed as a tree of chunks.

```pelago
import std.hash
import std.sha3

fn main() {
    print(hash.hex(sha3.kangarooTwelve([], [], 32)))
}
```

```text
1ac2d450fc3b4205d19da7bfca1b37513c0803577ac7167f06fe2ce1f0ef39e5
```
