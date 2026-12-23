---
title: "Builders"
description: "Making a list from another collection with [x of xs if cond ~> expr]."
---

A builder creates a list from another collection. Read `[x of xs if cond ~> expr]` as "for each `x` of `xs`, where `cond`, make `expr`". The `if` part is optional.

```pelago
fn main() {
    const xs = [1, 2, 3, 4, 5, 6]
    const squares = [x of xs ~> x * x]
    const even_squares = [x of xs if x % 2 == 0 ~> x * x]
    const labelled = [i, x of [7, 8] ~> "#i: #x"]
    print("#squares")
    print("#even_squares")
    print("#labelled")
}
```

```text
[1, 4, 9, 16, 25, 36]
[4, 16, 36]
["0: 7", "1: 8"]
```

The source can be a list, a range or a string's characters:

```pelago
fn main() {
    print("#([x of 0..4 ~> x * x])")
    print("#([c of "ab".chars() ~> c])")
}
```

```text
[0, 1, 4, 9]
['a', 'b']
```

## With closures

Lists also have `map`, `filter` and `each` with closures, and `sum()` on lists of numbers. They chain, and a chain runs as one loop; see [`iter`](../../library/core/collections/iter.md).

```pelago
fn main() {
    const total = [1, 2, 3].map(x ~> x * 10).sum()
    print("#total")
}
```

```text
60
```

## Related

[for](../control-flow/for.md), [Closures](../functions/closures.md)
