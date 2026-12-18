---
title: Numeric literals
description: "Integer and floating-point literals: bases, digit separators, typing and the tuple-index rule."
---

## Integer literals

```pelago
fn main() {
    print("#(1_000) #(0x1F) #(0b11) #(0o17)")
}
```

```text
1000 31 3 15
```

Decimal, hexadecimal (`0x`), binary (`0b`) and octal (`0o`) forms are accepted, with `_` as a digit separator. An integer literal takes the type the context asks for (`int` by default) and must fit it.

## Floating-point literals

`3.14`, `2.5e-1` and `1e3` are `float` literals. After a `.`, digits are read as a tuple position, so `t.0.1` means the second element of the first element of `t`.

## Related

[int](../../library/core/primitives/int.md), [float](../../library/core/primitives/float.md), [Lexical structure](./index.md)
