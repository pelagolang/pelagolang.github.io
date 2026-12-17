---
title: Value keywords
description: "true, false, none, self and Self: the words that stand for values and for the current type."
---

| Word | Kind | Meaning | Read more |
| --- | --- | --- | --- |
| `true`, `false` | hard | The two `bool` values. | [bool](../../library/core/primitives/bool.md) |
| `none` | hard | The absence of a value in an `option<T>`. There is no null. | [option](../../library/core/options/option.md) |
| `self` | hard | The value a method is working on. | [Structs](../../guide/types/struct.md) |
| `Self` | hard | The type of `self`. | [Interfaces](../../guide/types/interface.md) |

Because `none` is a keyword, it cannot be a variable name. A list called `none` is written `empty` or `nothing` instead.

## Related

[Options operators](../operators/options.md), [All keywords](./index.md)
