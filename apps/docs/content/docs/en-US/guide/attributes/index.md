---
title: Attributes
description: "Attributes are @name notes before an item: the ones the compiler acts on today (derive, checkfree, inline_always, leaf, noalloc, nowait, pure) and the library's (json), and what happens to an unknown one."
---

An attribute is a note written before a declaration: `@name`, or `@name(arguments)`. It does not change what the program means. It asks the compiler to generate code (`@derive`) or to check a promise about optimised code (`@checkfree`, `@leaf`, `@inline_always`).

```pelago frag
@derive(show, eq)
struct point { x: int, y: int }

@checkfree
fn sum(xs: [int]) -> int { 0 }
```

| Attribute | On | Effect | Page |
| --- | --- | --- | --- |
| `@derive(show, eq, order, hash, clone)` | `struct`, `enum`, `obj` | Generate the interface implementations. | [derive](./derive.md) |
| `@derive(fromJson, toJson)` | `struct`, `enum` | Generate JSON reading and writing; needs `import std.json`. | [derive](./derive.md), [typed JSON](../../library/std/data/json-typed.md) |
| `@derive(arbitrary)` | `struct`, `enum` | Generate values of the type for property tests; needs `import std.gen`. | [Testing](../../tools/test.md#your-own-types) |
| `@cases(n)`, `@replay("token")` | `test` with parameters | Set how many cases run, or run a kept failure first. | [Testing](../../tools/test.md#keeping-a-failure) |
| `@json("key")`, `@json(strict)` | field, `struct`, `enum` | Rename a JSON key; refuse unknown keys. | [typed JSON](../../library/std/data/json-typed.md) |
| `@checkfree` | `fn` | The build fails if an index test is left in the optimised function. | [checkfree](./checkfree.md) |
| `@inline_always` | `fn` | The function is copied into every call; the build fails if a call is left. | [inline_always](./inline-always.md) |
| `@meta_limit(n)` | `const` | Raise the step budget of the compile-time call that initialises it. | [meta_limit](./meta-limit.md) |
| `@deprecated("why", since: "1.2.0")` | declarations, fields, cases, `pub import` | Uses of the name get a warning, often with a quick fix. | [deprecated](./deprecated.md) |
| `@c` | `struct` | Lay the struct out as C does, so it can cross a foreign call. | [Foreign functions](../../reference/declarations/foreign-functions.md) |
| `@packed`, `@align(n)` | `@c struct`; `@align(n)` also on a field | Drop the padding, or raise the alignment to `n`. | [Foreign functions](../../reference/declarations/foreign-functions.md#packed-and-aligned-structs) |
| `@union` | `@c struct` | Make the fields share the same bytes, as a C union does. | [Foreign functions](../../reference/declarations/foreign-functions.md#unions) |
| `@vector` | `@c struct` | Cross a foreign call as a C vector of 8 or 16 bytes. | [Foreign functions](../../reference/declarations/foreign-functions.md#128-bit-numbers-vectors-and-long-double) |
| `@longdouble` | `@c struct` | Mark the struct as C's `long double`; `std.ffi.clongdouble` uses it. | [Foreign functions](../../reference/declarations/foreign-functions.md#128-bit-numbers-vectors-and-long-double) |
| `@link("name")`, `@symbol("name")` | `ext "C" fn` | Name the library and the exported symbol of a foreign function. | [Foreign functions](../../reference/declarations/foreign-functions.md) |
| `@indirect` | `ext "C" fn` | Declare a function by its signature, to call an address. | [std.ffi.library](../../library/std/system/ffi-library.md) |
| `@export`, `@export("name")` | `fn` | Let other languages call the function in a shared library. | [Exported functions](../../reference/declarations/exported-functions.md) |
| `@leaf` | `fn` | The build fails unless the optimised function makes no calls and keeps no stack slot. | [leaf](./leaf.md) |
| `@noalloc`, `@nowait`, `@pure` | `fn`, methods | The function never allocates, never waits, or never touches the outside world. | [promises](./promises.md) |
| `@assume(noalloc, nowait)` | `unsafe ext fn` | Take a C function's promise on trust. | [promises](./promises.md#c-functions) |

## Unknown attributes

An attribute the compiler does not know is an error, and so is a word in `@derive(...)` that cannot be derived. The message lists the valid ones, so a typo cannot turn a promise such as `@checkfree` off by accident:

```pelago error
@bogus
fn f() {}

fn main() {
    f()
}
```

```text
main:1:2: error: unknown attribute `@bogus`; the attributes are `@assume`, `@c`, `@longdouble`, `@vector`, `@packed`, `@align`, `@union`, `@link`, `@symbol`, `@indirect`, `@export`, `@derive`, `@json`, `@regex`, `@checkfree`, `@inline_always`, `@leaf`, `@noalloc`, `@nowait`, `@pure`, `@meta_limit`, `@deprecated`, `@cases`, `@replay`
```

```pelago error
@derive(nothing)
struct s { x: int }

fn main() {}
```

```text
main:1:9: error: `nothing` cannot be derived; the derivable words are clone, debug, eq, hash, order, show, fromJson, toJson, arbitrary
```

## The promises are checked on the optimised code

`@checkfree`, `@inline_always` and `@leaf` are judged by `pelago build` after optimisation (and by `pelago run` when it builds machine code). `pelago check` only checks types and names, so it does not report them.

## Related

- [Interfaces in core](../../library/core/interfaces/index.md), [Functions](../functions/index.md)
