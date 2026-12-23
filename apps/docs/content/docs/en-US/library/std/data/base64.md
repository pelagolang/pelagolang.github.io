---
title: std.base64
description: Base64 with the standard and URL alphabets.
---

```text
import std.base64
```

`encode` and `decode` use the standard alphabet with `=` padding; `encodeUrl` and `decodeUrl` use the URL alphabet. Decoding is strict (no spaces or line breaks) and returns `none` for invalid text. The work does not depend on the values of the bytes, so keys can pass through.

```pelago
import std.base64

fn main() {
    const text = base64.encode("hello".bytes().toList())
    print(text)
    if base64.decode(text) is some(back) { print(back.len()) }
}
```

```text
aGVsbG8=
5
```
