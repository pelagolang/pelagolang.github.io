---
title: std.simd
description: Several numbers operated on together with vector instructions.
---

```text
import std.simd
import { lanes } = std.simd
```

`lanes<T, N>` holds `N` numbers of one type and operates on them together. It is a plain value that copies like `[T; N]`. `T` is an integer of 8 to 64 bits, `float32` or `float`, and `lanes<bool, N>` is a mask. `N` is a power of two from 2 to 64, and the whole value is at most 64 bytes.

```pelago
import std.simd
import { lanes } = std.simd

fn main() {
    const a: lanes<int32, 4> = [1, 2, 3, 4]
    const b = lanes<int32, 4>.splat(10)
    print(a + b, a * 3, 100 - a, a[2])

    const big = a.isGt(lanes<int32, 4>.splat(2))
    print(big.choose(a, b), big.any(), big.countLive())
}
```

```text
lanes[11, 12, 13, 14] lanes[3, 6, 9, 12] lanes[99, 98, 97, 96] 3
lanes[10, 10, 3, 4] true 2
```

## Not there yet

Lanes have a fixed width `N`: there is no scalable `lanes<T>` yet. A function that takes or returns lanes passes them like any struct, not in vector registers. Vectors cannot be split, joined or widened.

## Making and reading

| Written | Result |
| --- | --- |
| `[1, 2, 3, 4]` where `lanes<T, 4>` is expected | those lanes |
| `lanes<T, N>.splat(x)`, `.counting(start, step)`, `.fromArray(a)` | every lane `x`, a sequence, an array's elements |
| `v[i]`, `v.with(i, x)`, `v.toArray()` | one lane, a copy with one lane replaced, the array |

## Memory

| Method | Meaning |
| --- | --- |
| `load(xs, at)`, `v.store(out!, at)` | all lanes, stopping when they are not all there |
| `loadPart(xs, at, fill)` | a vector and the mask of real lanes, for the tail of a loop |
| `loadWhere`, `storeWhere` | only the lanes a mask keeps |
| `gather`, `scatter` | by a vector of positions |
| `load2` to `load4`, `store2` to `store4` | split and join interleaved data |

## Arithmetic

`+ - * /` work lane by lane, with a number allowed on either side. Integer `+ - *` stop when any lane overflows; `+% -% *%` wrap, and `addSat` and `subSat` clamp. Integers also have `% & | ^ << >>`, `neg`, `abs`, `absDiff`, `average`, rotations and bit counts. Floats have `sqrt`, `floor`, `ceil`, `trunc`, `round`, `fma` and `copySign`, with the same bits on every CPU.

A `Where` form such as `addWhere(mask, b)` changes only the live lanes and never stops on the others.

## Comparing and masks

`a == b` compares the whole value. `isEq`, `isNe`, `isLt`, `isLe`, `isGt` and `isGe` give a mask. A mask has `choose(a, b)`, `& | ^ !`, `any`, `all`, `countLive`, `first`, `last` and `bits`.

## Rearranging and totals

`shuffle([3, 2, 1, 0])` takes constant indices. `lookup` takes them at run time. There are also `reverse`, `zipLow`, `zipHigh`, `evens`, `odds`, `slideUp`, `slideDown`, `compress` and `expand`.

`sum`, `product`, `dot`, `smallest` and `largest` reduce one vector. For float totals over a loop, `simd.total` gives the same bits for every vector width:

```pelago
import std.simd
import { lanes } = std.simd

fn main() {
    const xs: [float32] = [1.5, 2.5, 3.5, 4.5, 5.5]
    var t = simd.total<float32>()
    var i = 0
    while i < xs.len() {
        const (v, live) = lanes<float32, 4>.loadPart(xs, i, 0.0)
        t.add!(v, live)
        i += 4
    }
    print(t.sum())
}
```

```text
17.5
```

## Speed

On x86-64 and ARM64, 128-bit float arithmetic, checked and wrapping integer addition and subtraction, comparing, choosing and bit operations use vector instructions. The other operations run lane by lane, with the same results.
