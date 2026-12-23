---
title: "Declaring functions"
description: "fn, parameter and result types, return, single-expression bodies and functions that never return."
---

```pelago
fn add(a: int, b: int) -> int {
    a + b
}

fn double(x: int) -> int = x * 2

fn main() {
    print("#(add(1, 2)) #(double(21))")
}
```

```text
3 42
```

Every parameter has a type. The result type follows `->`; a function without one returns nothing. The last expression of a body is its result, and `return` leaves early. A single-expression function can be written with `=`.

```pelago
fn sign(n: int) -> int {
    if n > 0 { return 1 }
    if n < 0 { return -1 }
    0
}

fn main() {
    print("#(sign(5)) #(sign(-5)) #(sign(0))")
}
```

```text
1 -1 0
```

## Order

Functions can be declared in any order in a file; a function may call one that appears later, or itself.

## Never returning

A result type of `never` marks a function that does not come back, such as one that always calls `panic`. See [the stops in `core`](../../library/core/index.md).

## Main

A program starts at `fn main()`. It may return `void ! string`, and then an `err` ends the program with `error:` and the message.

```pelago exit
fn main() -> void ! string {
    err("could not start")
}
```

```text
error: could not start
```

## Related

[Declarations (reference)](../../reference/declarations/functions.md), [Errors](../errors/index.md), [Methods on structs](../types/struct.md)
