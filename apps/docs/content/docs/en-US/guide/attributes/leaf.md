---
title: "@leaf"
description: "@leaf: a promise that a function makes no calls and keeps no stack slot, so it needs no frame."
---

A leaf function does its work in registers: after optimisation it calls nothing and uses no stack. The code generator then emits it without a frame. `@leaf` states that promise, and the build fails if it does not hold.

```pelago frag
@leaf
fn add(a: int, b: int) -> int = a + b

fn main() { print(add(1, 2)) }
```

Built and run, it prints:

```text
3
```

## When the promise fails

```pelago error
@leaf
fn f(n: int) -> int {
    print(n)
    n
}

fn main() { print(f(1)) }
```

`pelago check` and `pelago build` both report:

```text
error[E0601]: `f` is `@leaf` but makes a call or keeps a stack slot
```

Printing needs a buffer on the stack, so `f` is not a leaf. A note under the error says what is left: a call, or a value kept on the stack, with its line when the compiler knows it.

## Related

- [Attributes](./index.md), [@inline_always](./inline-always.md), [@checkfree](./checkfree.md)
