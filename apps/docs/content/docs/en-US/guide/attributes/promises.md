---
title: "@noalloc, @nowait and @pure"
description: "Promises the compiler checks: a function that never allocates, never waits, or never touches the outside world. What breaks each one, and @assume for C functions."
---

A function can promise what it will not do. The compiler checks the promise for the function and for everything it calls, and reports the calls that lead to the problem. A function without a promise is not affected.

| Promise | The function, and everything it calls, never | Error |
| --- | --- | --- |
| `@noalloc` | allocates, grows or frees heap memory | E0604 |
| `@nowait` | sleeps, blocks or yields: locks, `join`, channels, `sleep`, files and the console (`print` too) | E0605 |
| `@pure` | does I/O, reads the clock or random bytes, reads or writes a module `var`, uses an atomic or a lock, or works with tasks | E0606 |

The promises combine. A `@pure` function may still allocate, and may change its own `inout` and `sink` arguments, which shows at the call. All three may stop the program: overflow, a bad index and `panic` are allowed.

```pelago
@noalloc
@nowait
fn apply(inout xs: [int], f: fn(int) -> int) {
    var i = 0
    while i < xs.len() {
        xs[i] = f(xs[i])
        i += 1
    }
}

@pure
fn doubled(sink xs: [int]) -> [int] {
    apply(xs!, x ~> x * 2)
    xs
}

fn main() {
    print(doubled([1, 2, 3]))
}
```

```text
[2, 4, 6]
```

## When a promise fails

```pelago error
@noalloc
fn add(inout xs: [int]) { xs.push!(1) }

fn main() {
    var xs: [int] = []
    add(xs!)
}
```

`pelago check`, the editor and `pelago build` report E0604, with the call that grows the list.

## Calls through values

- A function passed as an argument is judged by what each caller passes. `apply` above can be used by a promised caller with a harmless closure and by an ordinary caller with one that allocates.
- A function value the compiler cannot follow, such as one kept in a list, may be any function of the program used as a value with the same signature. One of those that breaks the promise is enough.
- A promise on a method of an `interface`, or on an `open` method, binds every type that implements or overrides it. A call to a method without the promise is judged by every method it could run.

## C functions

The compiler cannot see into C, so a call to it breaks every promise. An `unsafe ext` declaration can say what to take on trust:

```pelago frag
@assume(noalloc, nowait)
unsafe ext "C" fn abs(x: int32) -> int32
```

A wrong `@assume` is not detected. There is no `@assume(pure)`.

## Allocating nothing

A push that stays within reserved capacity still counts, because the check does not look at conditions. To place values somewhere without allocating, make a [`fixedarena`](../../library/core/collections/arena.md#fixedarena) outside the promised function and pass it in. [`sort!` and `sortUnstable!`](../../library/core/collections/list.md) do not allocate.

The promises are checked on the code before optimisation, so every build says the same. `@nowait` says nothing about how long a loop runs or about page faults.

## Related

- [Attributes](./index.md), [arena](../../library/core/collections/arena.md)
