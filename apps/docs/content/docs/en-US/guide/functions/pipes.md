---
title: "Pipes"
description: "The |> operator feeds a value into a function, so steps read in order."
---

`value |> f` calls `f(value)`, so a chain of steps reads left to right.

```pelago
fn shout(s: string) -> string = s.toUpper()

fn exclaim(s: string) -> string = s + "!"

fn main() {
    print("hi" |> shout |> exclaim)
}
```

```text
HI!
```

The right side is a function name or a function value, not a call with the first argument left out.

```pelago error
fn add(a: int, b: int) -> int = a + b

fn main() {
    print(3 |> add(4))
}
```

```text
`|>` needs a function on the right
```

## Related

[Pipe operator](../../reference/operators/pipe.md), [Closures](./closures.md)
