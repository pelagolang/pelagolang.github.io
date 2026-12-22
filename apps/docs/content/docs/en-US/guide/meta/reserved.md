---
title: Reserved words
description: "unsafe, ext and macro: what each one does today."
---

## unsafe

`unsafe { ... }` is a block, and a function can be declared `unsafe fn`. Calling an `unsafe fn` is only allowed inside an `unsafe` block or from another `unsafe fn`; anywhere else the checker reports an error. Calls to [foreign functions](../../reference/declarations/foreign-functions.md) follow the same rule.

## ext

`ext "C" fn name(...) -> type` declares a function implemented outside Pelago, for example in a C library. See [Foreign functions](../../reference/declarations/foreign-functions.md).

## macro

`macro` is a reserved word with no meaning yet. Compile-time code is written with [`meta`](./meta.md).

## Related

- [Keywords](../../reference/keywords/index.md), [Compile-time code](./index.md)
