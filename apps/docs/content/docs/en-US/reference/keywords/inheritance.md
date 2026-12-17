---
title: Inheritance keywords
description: "open, abstract, override, final and super: the words that control how an obj is extended."
---

These words apply to [`obj`](../../guide/types/obj.md), the heap object with single inheritance.

| Word | Kind | Meaning |
| --- | --- | --- |
| `open` | soft | This `obj` may be extended, or this method overridden. An `obj` is closed unless marked. |
| `abstract` | soft | An `obj` that cannot be created itself, or a method with no body that every child must provide. |
| `override` | soft | A method replaces one of the parent. |
| `final` | soft | An `obj` or method that may not be extended or replaced. |
| `super` | hard | The parent of the current `obj`. |

They are soft, so `open` and `final` remain usable as ordinary names outside a declaration.

## Not finished

`abstract` and `final` are accepted but not enforced on objects yet, and `super.method()` is not an expression yet.

## Related

[Objects](../../guide/types/obj.md), [Types reference](../declarations/types.md), [All keywords](./index.md)
