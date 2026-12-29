---
title: "Results"
description: "T ! E holds a value or an error: returning one, matching it and choosing an error type."
---

A function that can fail returns `T ! E`. Return `ok(value)` or `err(error)`, and `switch` on the outcome.

```pelago
enum parse_error {
    empty
    bad(text: string)
}

fn parse(s: string) -> int ! parse_error {
    if s.isEmpty() { return err(parse_error.empty) }
    switch s.parseInt() {
        case ok(n): ok(n)
        case err(_): err(parse_error.bad(copy s))
    }
}

fn main() {
    for input of ["12", "", "x1"] {
        switch parse(input) {
            case ok(n): print("ok #n")
            case err(.empty): print("empty")
            case err(.bad(t)): print("bad #t")
        }
    }
}
```

```text
ok 12
empty
bad x1
```

## Choosing an error type

The error type can be anything: a string for a quick program, or an enum or struct when the caller needs to tell failures apart. `core` and `std` return their own [error types](../../library/core/options/errors.md), such as `io_error`.

## Main

`main` may return `void ! string`; an `err` then ends the program with `error:` and the message. See [Declaring functions](../functions/declaring.md#main).

## Related

[`result`](../../library/core/options/result.md), [Passing errors up](./propagation.md), [Matching results](../switch/options-results.md)
