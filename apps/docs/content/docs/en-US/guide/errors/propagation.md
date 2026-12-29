---
title: "Passing errors up"
description: "The ? operator unwraps a value or returns the failure from the current function."
---

`?` after a result unwraps the `ok` value, or returns the error from the current function straight away. The function must itself return a compatible result.

```pelago
fn half(n: int) -> int ! string {
    if n % 2 != 0 { return err("odd number: #n") }
    ok(n / 2)
}

fn quarter(n: int) -> int ! string {
    const h = half(n)?
    half(h)
}

fn main() {
    for n of [8, 6] {
        switch quarter(n) {
            case ok(v): print("quarter: #v")
            case err(e): print("failed: #e")
        }
    }
}
```

```text
quarter: 2
failed: odd number: 3
```

## Options

`?` works on options too, in a function that returns an option.

```pelago
fn next(x: int?) -> int? {
    const v = x?
    v + 1
}

fn main() {
    print("#(next(1)) #(next(none))")
}
```

```text
some(2) none
```

## Different error types

The error types must match. Change one with `mapErr` before using `?`.

```pelago
enum failure { bad_input }

fn read_number(s: string) -> int ! failure {
    const n = s.parseInt().mapErr(_ ~> failure.bad_input)?
    ok(n)
}

fn main() {
    print("#(read_number("x").isErr())")
}
```

```text
true
```

## Branches

In a `void ! E` function, an `if`, `switch`, `select` or ternary at the end of the body passes on an error from any of its branches, as if that branch ended in `?`. A branch that gives no result is `ok`.

## Related

[Results](./results.md), [Option operators](../../reference/operators/options.md)
