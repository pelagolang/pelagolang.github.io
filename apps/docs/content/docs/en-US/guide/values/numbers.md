---
title: "Numbers and overflow"
description: "Integer and float arithmetic, division and remainder, and the wrapping, checked and saturating forms for overflow."
---

Integer division truncates toward zero and `%` is the remainder, which takes the sign of the left side.

```pelago
fn main() {
    print("#(7 / 2) #(7 % 2) #(-7 / 2) #(-7 % 2)")
    print("#(7.0 / 2.0)")
}
```

```text
3 1 -3 -1
3.5
```

Dividing an integer by zero stops the program with `stopped: division by zero`.

## Mixing types

Two numbers of different types are never mixed silently. Convert one of them first; see [Conversions](./conversions.md).

```pelago error
fn main() {
    const n = 7
    const half = 2.0
    print("#(n + half)")
}
```

```text
main:4:14: error: cannot use `+` on
```

## Overflow

Arithmetic on `int` that does not fit stops the program with `stopped: arithmetic overflow`. It never wraps by accident. When you want a different behaviour, ask for it by name:

| You want | Write | Result |
| --- | --- | --- |
| to be told | `a.checkedAdd(b)` | an option, `none` on overflow |
| to wrap around | `a +% b` | the low bits |
| to stop at the limit | `a.saturatingAdd(b)` | the largest or smallest `int` |

```pelago
fn main() {
    const big: int = 9223372036854775807
    print("#(big.checkedAdd(1) ?? -1)")
    print("#(big +% 1)")
    print("#(big.saturatingAdd(1))")
}
```

```text
-1
-9223372036854775808
9223372036854775807
```

The same families exist for subtraction and multiplication (`-%`, `*%`, `checkedMul`, `saturatingSub`). The limits of a type are `int.MIN` and `int.MAX`, and likewise for the other integer types.

## Related

[`int`](../../library/core/primitives/int.md), [`float`](../../library/core/primitives/float.md), [Arithmetic operators](../../reference/operators/arithmetic.md), [Math](../../library/core/math/index.md)
