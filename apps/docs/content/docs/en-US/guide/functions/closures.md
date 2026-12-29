---
title: "Closures"
description: "Writing closures with ~>, the implicit parameter it, capture lists and why a closure that borrows cannot be returned."
---

A closure is written `parameters ~> body`. With a single parameter left unnamed you may use `it`. Functions that take a closure declare its type as `fn(int) -> int`.

```pelago
fn twice(f: fn(int) -> int, x: int) -> int = f(f(x))

fn main() {
    print("#(twice(x ~> x * 3, 2))")

    const tripled = [1, 2, 3].map(~> it * 3).toList()
    print("#tripled")

    const add = (x: int, y: int) ~> x + y
    print("#(add(1, 2))")
}
```

```text
18
[3, 6, 9]
3
```

## Captures

A closure reads the variables around it, and sees their current value. A closure that changes one lists it in square brackets with the mode.

```pelago
fn main() {
    var k = 10
    const plus = x ~> x + k
    print("#(plus(1))")
    k = 20
    print("#(plus(1))")

    var count = 0
    [1, 2, 3].each([inout count] x ~> count += x)
    print("#count")
}
```

```text
11
21
6
```

## Returning a closure

A function cannot return a closure that borrows from it, because the captured values would not outlive the call. Return a [`box`](../ownership/box.md) of the function when you need to hand one back.

```pelago error
fn adder(n: int) -> fn(int) -> int = x ~> x + n

fn main() {}
```

```text
a function cannot return a function value, which would outlive what it uses
```

## Related

[Read access](../ownership/read-access.md), [`iter`](../../library/core/collections/iter.md), [Pipes](./pipes.md)
