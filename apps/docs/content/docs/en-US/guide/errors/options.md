---
title: "Options"
description: "T? holds a value or none: making one, testing it, supplying a fallback and chaining."
---

An option is written `T?`. It holds a value or `none`. A plain value converts to an option where one is expected, so a function returning `int?` can just `return i`.

```pelago
fn find(xs: [int], v: int) -> int? {
    for i, x of xs {
        if x == v { return i }
    }
    none
}

fn main() {
    print("#(find([4, 5], 5) ?? -1)")
    print("#(find([4, 5], 9) ?? -1)")
    print("#(find([4, 5], 9).isNone())")
    print("#(find([4, 5], 5))")
}
```

```text
1
-1
true
some(1)
```

## Taking the value out

`??` supplies a fallback, `is some(v)` and `switch` take the value out, and `?.` reads a field only when there is one.

```pelago
struct user { name: string }

fn main() {
    const a: int? = 3
    if a is some(v) { print("got #v") }

    const nobody: user? = none
    const ada: user? = user { name: "Ada" }
    print("#(nobody?.name ?? "-") #(ada?.name ?? "-")")

    var cache: int? = none
    cache ??= 3
    cache ??= 9
    print("#(cache ?? 0)")
}
```

```text
got 3
- Ada
3
```

`??=` assigns only when the option is empty. There is no `unwrap` that stops the program: say what happens when the value is missing.

## Related

[`option`](../../library/core/options/option.md), [Option operators](../../reference/operators/options.md), [Matching options](../switch/options-results.md)
