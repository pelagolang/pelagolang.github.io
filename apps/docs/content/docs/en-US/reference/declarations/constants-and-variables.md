---
title: Constants and variables
description: "const and var: grammar, the rules for changing a binding and for leaving it unset."
---

```text
const name = value
const name: type = value
var name = value
var name: type = value
```

A `const` is fixed once it is created. A `var` can be assigned again. Both can be written at the top of a module or inside a body, and the type can be left out when the value shows it.

```pelago
const limit = 10
const name: string = "pelago"
var counter: int = 0

fn bump() { counter += 1 }

fn main() {
    bump()
    bump()
    print(limit, name, counter)
}
```

```text
10 pelago 2
```

## A const cannot change

```pelago error
const x = 1
fn main() { x = 2 }
```

```text
main:2:13: error: `x` is a `const`, so it cannot be changed; declare it with `var`
```

## A variable needs a value

There is no uninitialised variable. A `var` is given its value where it is declared:

```pelago error
fn main() {
    var c: int
    print(c)
}
```

```text
main:2:9: error: a variable must be given a value when it is created
```

## Copying a const into a var

Values are copied, so changing the `var` does not change the `const` it came from:

```pelago
fn main() {
    const a = 5
    var b = a
    b += 1
    print(a, b)
}
```

```text
5 6
```

## Related

- [Values and copies](../../guide/ownership/values-and-copies.md)
- [Values and variables](../../guide/values/index.md)

## Module variables and threads

A `var` at the top of a module is for a single-threaded program:

- A program that calls [`workers`](../../guide/concurrency/runtime.md#several-workers) cannot declare one, in any of its own modules. Its tasks share a `const` holding `atomic`, `lock` or `rwlock`.
- A dependency cannot declare one, and cannot call `workers`. Only the program decides whether there are threads.

```pelago
const hits = atomic(0)

fn main() {
    workers(4)
    par_for(1000, i ~> { hits.add(1) })
    print(hits.load())
}
```

```text
1000
```

The standard library is exempt: it guards its own variables.

## Borrowing a module var

A function can reach a module `var` without being passed it, so it could replace or clear one that its caller is still using. That is a compile error: while a call can change the variable, the variable cannot be passed to it, looped over around it, or viewed (a `str` view or a pattern binding) across it. Pass or loop over `copy` of it.

```pelago
var names: [string] = ["ada"]

fn reset() {
    names.clear!()
}

fn main() {
    for n of copy names {
        reset()
        print(n)
    }
}
```

```text
ada
```

Without `copy`, the loop is refused. The same holds for a local that a closure changes: it cannot be passed to the call that is also given the closure.

