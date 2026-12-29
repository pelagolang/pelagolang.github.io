---
title: Control flow keywords
description: "if, switch, guard, for, while, loop, defer, become, is, to, step and the other words that steer a program."
---

## Branches

| Word | Kind | Meaning | Read more |
| --- | --- | --- | --- |
| `if`, `else` | hard | Conditional; `else if` chains. | [if and else](../../guide/control-flow/if-else.md) |
| `unless` | hard | Runs the block when the condition is false. | [unless](../../guide/control-flow/unless.md) |
| `switch`, `case` | hard | Pattern matching; every case is checked for completeness. | [Pattern matching](../../guide/switch/index.md) |
| `default` | soft | The catch-all case. Special only inside `switch`. | [Default](../../guide/switch/guards-default.md) |
| `guard` | hard | "Leave early unless this is true." | [guard](../../guide/control-flow/guard.md) |
| `is` | hard | Tests an enum case or a type, and binds its parts. | [is](../../guide/switch/is.md) |

## Loops

| Word | Kind | Meaning | Read more |
| --- | --- | --- | --- |
| `for` | hard | Loops over keys, indexes, ranges or values. | [for](../../guide/control-flow/for.md) |
| `in` | hard | Keys, indexes and ranges (`for i in 0..10`); also membership, `x in 1..5`. | [Ranges](../../guide/control-flow/ranges.md) |
| `of` | hard | Values: `for x of items`. | [for](../../guide/control-flow/for.md) |
| `step` | soft | The increment after a range: `0..10 step 2`. | [Ranges](../../guide/control-flow/ranges.md) |
| `while` | hard | Loops while a condition holds. | [while](../../guide/control-flow/while.md) |
| `do` | hard | `do { ... } while cond`: run the body once, then again while `cond` holds. | [while](../../guide/control-flow/while.md) |
| `loop` | hard | Loops until a `break`. | [loop](../../guide/control-flow/loop.md) |
| `break`, `continue` | hard | Leave the loop, or go to the next turn. | [break and continue](../../guide/control-flow/break-continue.md) |

## Leaving

| Word | Kind | Meaning | Read more |
| --- | --- | --- | --- |
| `return` | hard | Leaves the function with a value. | [Functions](../../guide/functions/index.md) |
| `defer` | hard | Runs a statement when the scope ends. | [defer](../../guide/control-flow/defer.md) |
| `become` | hard | A guaranteed tail call. | [Tail calls](../../guide/control-flow/tail-calls.md) |
| `yield` | hard | Gives the next value of a [generator](../../library/core/collections/iter.md). | |

## In expressions and signatures

| Word | Kind | Meaning |
| --- | --- | --- |
| `to` | soft | Conversion, special only after an expression: `x to float`. See [Conversion](../operators/conversion.md). |
| `from` | soft | Special only after `import` or `use`. |
| `it` | soft | The implicit parameter of a one-parameter closure; special only inside a closure. |
| `where` | soft | Special only after a function or type signature, where it states bounds on generics. See [Generics](../../guide/types/generics.md). |

## Related

[Exhaustiveness](../semantics/exhaustiveness.md), [All keywords](./index.md)
