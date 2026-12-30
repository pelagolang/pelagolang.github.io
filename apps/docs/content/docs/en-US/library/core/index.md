---
title: core
description: "The always-available library: primitive types, collections, text, options and results, tasks, and the interfaces everything else builds on."
---

`core` is the part of the library that needs no `import`. Every name it declares `pub` is in scope in every file, and the methods of its types come with the types, so `xs.sort!()`, `name.toUpper()` and `n.checkedAdd(1)` just work. It is written in Pelago itself, in `compiler/core/core.pel` and the modules under `compiler/core/core/`; the few functions marked `ext` are provided by the backend.

If you are new to this reference, read [How to read this documentation](../index.md#how-to-read-this-documentation) first.

## Modules

| Area | What is in it | Pages |
| --- | --- | --- |
| Primitive types | `bool`, `char`, every integer and float width, one page each | [Primitive types](./primitives/index.md) |
| Wide numbers (overviews) | `int128` to `uint256`, `float16`, `float128`, `float256` | [Wide integers](./wide-integers.md), [Wide and narrow floats](./wide-floats.md) |
| Text | `string` and `str`, `chars`, splitting, searching, parsing | [Text](./text/index.md): [string](./text/string.md), [str](./text/str.md), [parsing](./text/parsing.md) |
| Collections | `list<T>`, `iter<T>`, `map<K, V>`, `set<T>` | [Collections](./collections/index.md): [list](./collections/list.md), [iter](./collections/iter.md), [map](./collections/map.md), [set](./collections/set.md) |
| Absence and failure | `T?` and `T ! E` | [Options and results](./options/index.md): [option](./options/option.md), [result](./options/result.md), [error types](./options/errors.md) |
| Math | The `math` namespace | [Math](./math/index.md) |

Not yet given their own pages (they exist in the source and are described inside the guide): braids (`core/braid.pel`), tasks and channels (`core/tasks.pel`), boxes and pools (`core/boxes.pel`, `core/pool.pel`), and the runtime support in `core/rt.pel`.

## Interfaces

These interfaces are declared in `core` itself. Other types and the language use them. Each has its own page: [Interfaces](./interfaces/index.md).

| Interface | Method | What it enables |
| --- | --- | --- |
| `show` | `fn show(self) -> string` | Printing and `#( )` interpolation. |
| `eq` | `fn eq(self, other: Self) -> bool` | `==` and `!=`. Plain `struct` and `enum` types have it already; an `obj` must say so. |
| `order : eq` | `fn cmp(self, other: Self) -> int` | `<`, `>`, `<=`, `>=`, sorting, `min` and `max`. A negative, zero or positive number. |
| `hash : eq` | `fn hash(self) -> int` | Being a `map` key or a `set` member. |
| `clone` | `fn clone(self) -> Self` | `copy` on an `obj`. Plain data has it already. |
| `converts<E>` | `fn convert(self) -> E` | Lets `?` and `to` turn one error type into another. The name is a placeholder. |
| `add`, `sub`, `mul`, `div`, `rem` | `fn add(self, other: Self) -> Self` and so on | The operators `+`, `-`, `*`, `/`, `%` on your own types. |
| `neg` | `fn neg(self) -> Self` | Unary `-`. |

## Types declared in core

| Type | Meaning |
| --- | --- |
| `parse_error` | A failed text-to-number conversion, with a `message`. It is `show`. |
| `io_error` | A failed file or stream operation: `kind: io_kind` and `message`. |
| `io_kind` | Why an I/O operation failed: fifteen kinds from `notFound` to `other`, listed in [Error types](./options/errors.md#io_error-and-io_kind). |

## Functions in the prelude

| Function | Signature | Behaviour |
| --- | --- | --- |
| `print` | `fn print(...values: any show)` | Writes the values to standard output with a line end. |
| `assert` | `fn assert(condition: bool)` | Stops the program when the condition is false. |
| `assume` | `fn assume(condition: bool)` | In a property test, throws the case away when the condition is false. Elsewhere it is the same as `assert`. |
| `panic` | `fn panic(message: string) -> never` | Stops the program with the message. |
| `todo` | `fn todo() -> never` | Marks code not written yet; stops when reached. |
| `unreachable` | `fn unreachable() -> never` | Marks a place that must not be reached; stops when reached. |

Every stop prints `stopped: <reason>`, with the file and line when known, and ends the program with a non-zero status.
