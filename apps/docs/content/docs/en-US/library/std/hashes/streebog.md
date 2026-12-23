---
title: std.streebog
description: Streebog-256 and Streebog-512 (GOST R 34.11-2012).
---

```text
import std.streebog
```

`streebog.streebog.new256()` and `new512()` make a hasher with the `std.hash` interface. Bytes come out in the order of the computation; RFC 6986 prints its numbers the other way round.

```pelago
import std.streebog
import std.hash

fn main() {
    print(hash.digestText(streebog.streebog.new256(), "abc").len())
    print(hash.digestText(streebog.streebog.new512(), "abc").len())
}
```

```text
32
64
```

The substitution is a table lookup, so the running time can depend on the data through the cache. Do not use it where that matters.
