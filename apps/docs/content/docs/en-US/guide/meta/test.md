---
title: test
description: "test blocks: naming checks inside the source file, how pelago test runs them, and assert."
---

A `test` block is a named group of checks, written in a file of a `tests/` folder:

```pelago frag
/// tests/sums.pel
test "addition works" {
    assert(1 + 1 == 2)
}
```

`assert(condition)` is in the prelude and stops the program when the condition is false.

## Parameters

A block with parameters is a property test. `pelago test` runs it with many generated values and shrinks a failure to a small case:

```pelago frag
/// tests/sums.pel
test "addition commutes" (a: int from -100..=100, b: int from -100..=100) {
    assert(a + b == b + a)
}
```

See [Property tests](../../tools/test.md#property-tests).

## Running tests

`pelago test <path>` runs every `test` block in the `tests/` folders of a package, each on its own, and a test passes when it ends. A block anywhere else is type checked but never run. The options, the output and the whole-file form are in [Testing](../../tools/test.md).

`test` is a soft keyword: it starts a test only when a string follows it, so `test` is still a fine name for a variable.

## Related

- [Testing](../../tools/test.md), [Compile-time code](./index.md), [Errors](../errors/index.md)
