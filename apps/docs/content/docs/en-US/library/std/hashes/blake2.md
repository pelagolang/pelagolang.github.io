---
title: std.blake2
description: BLAKE2b and BLAKE2s, fast secure hashes with built-in keys.
---

```text
import std.blake2
import std.hash
import { blake2b, blake2s } = std.blake2
```

BLAKE2 (RFC 7693) is as secure as SHA-3 and faster than SHA-2. Both are [`hasher`](./hash.md)s, and keying, a salt and a personalisation string are part of the algorithm, so a keyed BLAKE2 is already a MAC and needs no HMAC.

| Hash | Words | Digest | Best on |
| --- | --- | --- | --- |
| `blake2b` | 64-bit | 1 to 64 bytes | 64-bit machines |
| `blake2s` | 32-bit | 1 to 32 bytes | small machines |

The digest length is part of the hash: BLAKE2b with 32 bytes is not BLAKE2b-512 cut short.

## Constructors

| Constructor | Result | Notes |
| --- | --- | --- |
| `blake2b.new(size)` | `blake2b` | Unkeyed, `size` bytes of digest (1 to 64). |
| `blake2b.keyed(size, key)` | `blake2b` | A MAC: `key` is 1 to 64 bytes. |
| `blake2b.custom(size, key, salt, personal)` | `blake2b` | A key of 0 to 64 bytes, a salt of 0 or 16 bytes and a personalisation string of 0 or 16 bytes. |
| `blake2s.new(size)` | `blake2s` | Unkeyed, `size` bytes of digest (1 to 32). |
| `blake2s.keyed(size, key)` | `blake2s` | A MAC: `key` is 1 to 32 bytes. |
| `blake2s.custom(size, key, salt, personal)` | `blake2s` | A key of 0 to 32 bytes, a salt of 0 or 8 bytes and a personalisation string of 0 or 8 bytes. |

`size` and `key` are `int` and `[byte]`. The block size is 128 bytes for `blake2b` and 64 for `blake2s`, and `outputSize()` is the `size` you chose. Both have the methods of every [`hasher`](./hash.md).

```pelago
import std.blake2
import std.hash
import { blake2b, blake2s } = std.blake2

fn main() {
    print(hash.hex(hash.digestText(blake2b.new(32), "abc")))
    print(hash.hex(hash.digestText(blake2s.new(32), "abc")))
    const tag = hash.digestText(blake2b.keyed(32, "secret key".bytes().toList()), "message")
    print(hash.hex(tag))
}
```

```text
bddd813c634239723171ef3fee98579b94964e3bb1cb3e427262c8c068d52319
508c5e8c327c14e2e1a72ba34eeb452f37458b209ed63a294d999b4c86675982
f71324f0d1339cc29166e351477087fdabee524aea02eb2ff2b79f52eeaea4e4
```

Only `+%`, `^` and rotations touch the data, so the time does not depend on what is hashed. Checked against Python's `hashlib.blake2b` and `blake2s`, including keys, salts and personalisation. [Argon2](../crypto/password.md) is built on BLAKE2b.

## Edge cases

- A size outside the range, a key that is too long, or a salt or personalisation string of any length other than the two allowed stops the program with `assertion failed`. They are checked, not clamped.
- `finish()` works on a copy: it is safe to read a digest, feed more bytes and read again, and the second digest covers everything fed.
- The same key and message with two different sizes give two unrelated digests.
- Use [`hash.equalConstTime`](./hash.md) to compare a received tag with a computed one.
