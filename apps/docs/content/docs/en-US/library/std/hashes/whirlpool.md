---
title: std.whirlpool
description: Whirlpool, a 512-bit hash.
---

```text
import std.whirlpool
```

`whirlpool.whirlpool.new()` makes a hasher (ISO/IEC 10118-3) with the `std.hash` interface.

```pelago
import std.whirlpool
import std.hash

fn main() {
    print(hash.digestText(whirlpool.whirlpool.new(), "abc").len())
}
```

```text
64
```

The substitution is a table lookup, so the running time can depend on the data through the cache. Do not use it where that matters.
