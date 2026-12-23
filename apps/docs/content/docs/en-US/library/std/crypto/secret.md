---
title: std.secret
description: Wipe keys and other secrets from memory.
---

```text
import std.secret
```

`secret.wipe(xs!)` zeroes every element of a list of numbers and keeps its length. `secret.secretBytes(data!!)` takes over a list of bytes and zeroes it when it is dropped.

```pelago
import std.secret

fn main() {
    var bytes: [byte] = [9, 8, 7]
    secret.wipe(bytes!)
    print(bytes)
    const key = secret.secretBytes([1, 2, 3, 4])
    print(key.len(), key.with(b ~> b[0]))
}
```

```text
[0, 0, 0]
4 1
```

Wiping overwrites memory the program still owns. It cannot reach copies made earlier: a list that grew left its old block behind, and the compiler may keep a value in a register or on the stack. Build a secret in one piece, keep it in a `secretBytes`, and do not copy it out.
