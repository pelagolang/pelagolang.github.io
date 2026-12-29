---
title: "Constants and variables"
description: "const and var, type inference and annotations, initialisation, scope and shadowing."
---

`const` binds a name to a value that cannot change. `var` binds one that can. Prefer `const`; it tells the reader that nothing later changes the value.

```pelago
fn main() {
    const language = "Pelago"
    var count: int = 10
    count += 5
    count++
    print("#language #count")
}
```

```text
Pelago 16
```

A type is inferred from the value, or written after a colon. Compound assignments (`+=`, `-=`, `*=`, `/=`) and `++` / `--` are statements on a `var`.

## Constants stay constant

A `const` cannot be assigned to, and that holds all the way down: the elements of a `const` list cannot be changed either.

```pelago error
fn main() {
    const limit = 10
    limit = 20
}
```

```text
main:3:5: error: `limit` is a `const`, so it cannot be changed; declare it with `var`
```

## Every variable has a value

A variable must be given a value when it is created, so there is no such thing as reading an unset one.

```pelago error
fn main() {
    var x: int
    x = 1
}
```

```text
main:2:5: error: a variable must be given a value when it is created
```

## Scope and shadowing

A name lives until the end of the block it is declared in. An inner block may declare the same name again, which hides the outer one until the block ends. Declaring a name twice in the **same** block is an error.

```pelago
fn main() {
    const x = 1
    {
        const x = "inner"
        print(x)
    }
    print(x)
}
```

```text
inner
1
```

```pelago error
fn main() {
    const x = 1
    const x = x + 1
}
```

```text
main:3:11: error: `x` is already defined in this scope; pick another name
```

## Outside functions

A `const` can also be declared at the top of a file. A plain `var` at the top of a file is allowed only in a program that never starts worker threads; see [Constants and variables (reference)](../../reference/declarations/constants-and-variables.md).

```pelago
const limit = 3

fn main() {
    print("#limit")
}
```

```text
3
```

## Related

[Moves](../ownership/moves.md), [Values and copies](../ownership/values-and-copies.md), [Declarations](../../reference/declarations/constants-and-variables.md)
