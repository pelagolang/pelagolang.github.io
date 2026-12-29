---
title: Compile-time code and tests
description: "meta for code that runs while compiling, test blocks, and unsafe, ext and the reserved word macro."
---

This chapter covers the parts of Pelago that are about the build rather than the running program.

| Feature | What it is | State | Page |
| --- | --- | --- | --- |
| `meta fn`, `meta call()` | Run ordinary Pelago code while compiling and use the result as a constant. | Works | [meta](./meta.md) |
| `meta embedText`, `embedBytes`, `embedDir` | Put a file or folder into the program. | Works | [Embedding files](./embed.md) |
| `test "name" { ... }` | A named block of checks. | Run by `pelago test` | [test](./test.md) |
| `unsafe`, `ext`, `macro` | Low-level code, foreign functions and macros. | `unsafe` and `ext` work; `macro` is only reserved | [Reserved words](./reserved.md) |

Pelago has no preprocessor and no separate macro language: compile-time code is the same language, written with `meta`.

## Related

- [Keywords](../../reference/keywords/index.md), [Functions](../functions/index.md)
