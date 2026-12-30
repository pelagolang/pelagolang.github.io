---
title: std.gen
description: The generated values behind property tests.
---

`std.gen` makes the values that a [property test](../../../tools/test.md#property-tests) runs on. `pelago test` uses it for every `test` block with parameters, so there is nothing to import or call yourself.

```pelago frag
/// tests/lists.pel
test "a copy is equal" (xs: [int]) {
    const ys = copy xs
    assert(ys == xs)
}
```

Each value is built from a sequence of whole numbers, the choices. A fresh case takes them from a seeded [`std.random`](./random.md) generator, so the same seed gives the same values in the interpreter and in native code. To shrink a failure, the test runner edits the choices and runs the case again. The `--replay` token is the list of choices of one case.

You can write generators of your own that draw from a `tape`, or derive them: see [Your own types](../../../tools/test.md#your-own-types). `run`, `open` and `note` are used by the code that `pelago test` generates.
