---
title: Declaration keywords
description: "var, const, fn, struct, enum, interface, impl, obj, type, mod, import, pub and the other words that introduce or modify a declaration."
---

| Word | Kind | Meaning | Read more |
| --- | --- | --- | --- |
| `var` | hard | A variable that can be changed. | [Variables](../../guide/values/index.md) |
| `const` | hard | A variable that cannot be changed, all the way down. | [Variables](../../guide/values/index.md) |
| `fn` | hard | Declares a function. | [Functions](../../guide/functions/index.md) |
| `struct` | hard | A bundle of named fields; a value. | [Structs](../../guide/types/struct.md) |
| `enum` | hard | A type that is exactly one of several named cases. | [Enums](../../guide/types/enum.md) |
| `interface` | hard | A list of functions a type promises to provide. | [Interfaces](../../guide/types/interface.md) |
| `impl` | hard | States that a type provides an interface, or adds methods to a type. | [Interfaces](../../guide/types/interface.md) |
| `obj` | hard | A heap object with inheritance, `obj dog : animal`. | [Objects](../../guide/types/obj.md) |
| `type` | soft | Gives a new name to an existing type. Special only where a declaration starts. | [Type aliases](../../guide/types/aliases.md) |
| `mod` | hard | A module, usually one file. | [Modules](../../guide/modules/index.md) |
| `pkg` | soft | Only in `pub pkg`: visible everywhere in the package, but not to packages that depend on it. An ordinary name elsewhere. | [Visibility](../../guide/modules/visibility.md#package-wide-names) |
| `import` | hard | Brings names from another module into scope. | [Imports](../../guide/modules/imports.md) |
| `use` | hard | Alternative spelling of `import`. | [Imports](../../guide/modules/imports.md) |
| `export` | hard | Alternative spelling of `pub` for re-exports. | [Re-exports](../../guide/modules/reexport.md) |
| `pub` | hard | Visible outside its module. | [Visibility](../../guide/modules/visibility.md) |
| `priv` | hard | Private to its module. This is the default, so writing it is optional. | [Visibility](../../guide/modules/visibility.md) |
| `ext` | soft | Declares something defined outside the language; `ext "C" fn` is a foreign function. | [Foreign functions](../declarations/foreign-functions.md) |
| `meta` | hard | Compile-time code: `meta expr`, `meta fn`, `meta N: int`, `meta if`. | [Compile-time code](../../guide/meta/meta.md) |
| `macro` | hard | Reserved. | [Reserved words](../../guide/meta/reserved.md) |
| `union` | soft | Reserved: one memory slot that holds one of several layouts. | |
| `static` | soft | Reserved: a value that lives for the whole program, or belongs to a type. | |
| `operator` | soft | Reserved: defines what an operator means for a type. Today operators are defined by implementing the interfaces in [Operators](../../library/core/interfaces/operators.md). | |
| `init` | soft | Runs when a value is first created. | [Objects](../../guide/types/obj.md) |
| `deinit` | hard | Runs when a value goes away. | [Cleanup](../../guide/ownership/cleanup.md) |
| `new` | soft | Reserved. Heap values are made with `box(value)`. | [box](../../library/core/collections/box.md) |
| `delete` | soft | Reserved. A box is released when its owner goes away, or consumed with `take!!()`. | [box](../../library/core/collections/box.md) |

A soft keyword is special only in the place the grammar expects it. `type` starts an alias only at the start of a declaration, so a field or variable may still be called `type`.

## Related

[Declarations reference](../declarations/index.md), [All keywords](./index.md)
