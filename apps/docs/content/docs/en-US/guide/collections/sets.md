---
title: "Sets"
description: "Keeping unique values, testing membership and walking a set."
---

A set keeps each value once, in the order values were first added. `insert!` and `remove!` report whether they changed anything.

```pelago
fn main() {
    var seen: set<int> = set { 1, 2 }
    print("#(seen.insert!(2)) #(seen.insert!(3))")
    print("#(seen.len()) #(seen.contains(3))")
    print("#(seen.remove!(1)) #seen")
}
```

```text
false true
3 true
true {2, 3}
```

`x in s` is the same test as `s.contains(x)`. Elements must support equality and hashing, which numbers, text, `char`, `bool` and plain structs and enums do. There are no union or intersection methods yet; build them with a loop and `contains`.

```pelago
fn main() {
    const a: set<int> = set { 1, 2, 3 }
    const b: set<int> = set { 2, 3, 4 }
    var both: set<int> = set {}
    for x of a {
        if x in b { both.insert!(x) }
    }
    print("#both")
}
```

```text
{2, 3}
```

## Related

[Every set method](../../library/core/collections/set.md), [Maps](./maps.md)
