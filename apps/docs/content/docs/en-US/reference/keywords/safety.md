---
title: Safety and edge keywords
description: "unsafe, linear, once, async, await, test, asm, volatile and atomic."
---

| Word | Kind | Meaning | Read more |
| --- | --- | --- | --- |
| `unsafe` | hard | `unsafe { ... }` blocks and `unsafe fn` parse, but the checker treats them like ordinary code today. | [Reserved words](../../guide/meta/reserved.md) |
| `linear` | soft | Reserved: marks a type whose values must be consumed exactly once. | |
| `once` | soft | The type of a closure that can be called only once: `once fn() -> int`. | |
| `async` | hard | Makes a function run as a task; the call starts it. | [async](../../guide/concurrency/async.md) |
| `await` | hard | Waits for an `async` call and takes its result. | [async](../../guide/concurrency/async.md) |
| `test` | soft | A test block. `pelago test` runs the ones in a `tests/` folder. | [test](../../guide/meta/test.md) |
| `asm` | soft | Starts a block of processor instructions, inside `unsafe`. | [Inline assembly](../declarations/inline-assembly.md) |
| `volatile` | soft | Reserved. | |
| `atomic` | soft | Reserved for atomic operations. | [Concurrency](../../guide/concurrency/index.md) |

## Related

[All keywords](./index.md)
