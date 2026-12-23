---
title: test
description: "test blocks: naming checks inside the source file, how pelago test runs them, and assert."
---

A `test` block is a named group of checks written next to the code it checks:

```pelago frag
test "addition works" {
    assert(1 + 1 == 2)
}
```

`assert(condition)` is in the prelude and stops the program when the condition is false.

## Running tests

`pelago test <path>` runs every `test` block of a file or package, each on its own, and a test passes when it ends. A program that is built or run ignores its `test` blocks. The options, the output and the `tests/` folder form are in [Testing](../../tools/test.md).

`test` is a soft keyword: it starts a test only when a string follows it, so `test` is still a fine name for a variable.

## Related

- [Testing](../../tools/test.md), [Compile-time code](./index.md), [Errors](../errors/index.md)
