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

## Rules the checker enforces

- An `obj` can be extended only when it is `open` or `abstract`, and never when it is `final`.
- `override fn` replaces a method that is `open`, `abstract` or itself an override, never a `final` one, and there must be a method to replace.
- An `abstract` method has no body. Every `obj` that is not `abstract` must give each one a body.
- An `abstract obj` cannot be created with a literal; create one of its derived objs.
- `super.method()` inside a method calls the base's version of `method`.

## Related

[Objects](../../guide/types/obj.md), [Types reference](../declarations/types.md), [All keywords](./index.md)
