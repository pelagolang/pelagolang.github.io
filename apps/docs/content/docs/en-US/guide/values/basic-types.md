---
title: "Basic types"
description: "int, float, bool, char and string: literals, sizes and where each type has its full page."
---

| Type | Examples | Notes |
| --- | --- | --- |
| [`int`](../../library/core/primitives/int.md) | `42`, `1_000_000`, `0xFF`, `0b1010` | 64-bit signed. Overflow stops the program. |
| [`float`](../../library/core/primitives/float.md) | `3.14`, `1e-3` | 64-bit floating point. |
| [`bool`](../../library/core/primitives/bool.md) | `true`, `false` | The only type a condition accepts. |
| [`char`](../../library/core/primitives/char.md) | `'a'`, `'\t'` | One Unicode character. |
| [`string`](../../library/core/text/string.md) | `"hello"` | Text stored as UTF-8. |

Underscores in a number are ignored, so `1_000_000` is one million. There is no `null`: a value that may be missing has an [option](../errors/options.md) type.

```pelago
fn main() {
    const hex = 0xFF
    const bits = 0b1010
    const big = 1_000_000
    print("#hex #bits #big")
    print("#(1.5e3) #(true && !false) #('A')")
}
```

```text
255 10 1000000
1500 true A
```

## Sized and wide types

Sized integers (`int8`, `uint8`, `int16`, `uint16`, `int32`, `uint32`, `int64`, `uint64`) exist for compact data and file formats, and `uint` is the unsigned word. For values beyond 64 bits there are `int128`, `uint128`, `int256` and `uint256`; see [Wide integers](../../library/core/wide-integers.md). The extra float formats are on [Wide floats](../../library/core/wide-floats.md). Each type has its own page under [Primitive types](../../library/core/primitives/index.md).

## Related

[Numbers and overflow](./numbers.md), [Conversions](./conversions.md), [Tuples](../types/tuples.md)
