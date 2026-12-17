---
title: Access mode keywords
description: "let, inout, sink, copy and any: how a value is passed, shared and consumed."
---

| Word | Kind | Meaning | Short form |
| --- | --- | --- | --- |
| `let` | hard | Read-only access. The silent default; writing it is optional. | none |
| `inout` | hard | Exclusive, changeable access for the duration of a call. Repeated at the call site. | `x!` |
| `sink` | hard | Takes the value away from the caller. Repeated at the call site. | `x!!` |
| `copy` | hard | Makes an independent copy of an owning value. | none |
| `any` | soft | "Any type that provides this interface": dynamic dispatch through an interface. | none |

The short forms also mark method calls: `c.bump!()` changes the receiver and `c.close!!()` consumes it. The long words stay valid.

## Related

[Ownership](../../guide/ownership/index.md), [Call-site marks](../operators/call-site-marks.md), [Interfaces](../../guide/types/interface.md), [All keywords](./index.md)
