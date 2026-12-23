---
title: "Conversions"
description: "to for conversions that cannot lose information, and named methods for the ones that can."
---

`x to T` converts when nothing can be lost, such as `int` to `float` or a small unsigned integer to a wider one.

```pelago
fn main() {
    const small: uint8 = 200
    print("#(7 to float / 2.0)")
    print("#(small to int + 100)")
}
```

```text
3.5
300
```

When information could be lost, `to` is refused and you say what you mean with a method.

```pelago error
fn main() {
    const x: int = 5
    const y = x to int8
}
```

```text
main:3:15: error: cannot convert `int` to `int8` with `to`; this can lose information, so `to` does not allow it
```

| Method | Does |
| --- | --- |
| `truncInt()`, `floorInt()`, `ceilInt()`, `roundInt()` | `float` to `int`, rounding toward zero, down, up or to nearest (halves go away from zero). |
| `toByteChecked()` | `int` to `byte`, or `none` when it does not fit. |
| `wrapToByte()`, `wrapToInt32()`, `wrapToUint32()` | Keep the low bits. |

```pelago
fn main() {
    print("#((-2.5).truncInt()) #((-2.5).floorInt()) #(2.5.ceilInt()) #((-2.5).roundInt())")
    print("#(300.toByteChecked()) #(300.wrapToByte())")
}
```

```text
-2 -3 3 -3
none 44
```

Text becomes a number with `parseInt()` and `parseFloat()`, which return a [result](../errors/results.md) because the text may not be a number; see [Parsing](../../library/core/text/parsing.md). Your own types can define conversions through the [`converts`](../../library/core/interfaces/converts.md) interfaces.

## Related

[Conversion operators](../../reference/operators/conversion.md), [Numbers and overflow](./numbers.md)
