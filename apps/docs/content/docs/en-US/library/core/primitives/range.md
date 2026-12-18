---
title: range
description: "Ranges: a..b and a..=b, open ends, contains, iter, walking with for and step, and slicing."
---

A range is a span of values between two ends. `a..b` includes `a` and leaves out `b`. `a..=b` includes both. The type is written `range<T>`, where `T` is the type of the ends: `0..5` is a `range<int>`, `'a'..='z'` a `range<char>`.

```pelago
fn main() {
    const r = 2..5
    print(r.contains(2), r.contains(5))
    const q = 2..=5
    print(q.contains(5))
}
```

```text
true false
true
```

## Forms

| Form | Meaning |
| --- | --- |
| `a..b` | From `a` up to, not including, `b`. |
| `a..=b` | From `a` up to, including, `b`. |
| `a..` | From `a` with no end. |
| `..b`, `..=b` | No start, up to `b` (excluded or included). |

An end can be any expression of the right type. A range whose start is past its end, `5..2`, is empty: it contains nothing and walks zero times. It is not an error.

## contains

`r.contains(x)` is `true` when `x` lies inside the range. It works for every ordered type, and open ends are open: `(..=10).contains(-3)` is `true`. The operator form `x in r` means the same and is what [`switch` range patterns](../../../guide/switch/values.md) use.

```pelago
fn main() {
    const c = 'q'
    print(c in 'a'..='z')
    print((0..0).contains(0))
    print((..=10).contains(-3))
}
```

```text
true
false
true
```

## Walking a range

A `for` loop takes an integer range directly. `step` sets the increment; a negative step counts down from the larger end.

```pelago
fn main() {
    var sum = 0
    for i of 0..4 { sum += i }
    print(sum)
    for i of 10..0 step -4 { print(i) }
    for i of 5..2 { print(i) }
    print("done")
}
```

```text
6
10
6
2
done
```

The empty range `5..2` runs the body zero times. More in [Ranges in the guide](../../../guide/control-flow/ranges.md) and [for](../../../guide/control-flow/for.md).

## iter

`range<int>` has `iter()`, which gives an [`iter<int>`](../collections/iter.md), so every adapter applies.

```pelago
fn main() {
    print((0..5).iter().map(x ~> x * 2).toList())
    print((1..=4).iter().sum())
}
```

```text
[0, 2, 4, 6, 8]
10
```

`iter` builds the numbers up front into a list, so a very large range costs memory; a `for` over the range does not. A range with no start or no end stops the program when walked: ``an open range with no end cannot be iterated``.

## Slicing

A range indexes a list, an array or a string to take a part of it.

```pelago
fn main() {
    const xs = [10, 20, 30, 40]
    print(xs[1..3], xs[..2], xs[2..], xs[1..=2])
    const empty: [int] = []
    print(empty[0..0])
}
```

```text
[20, 30] [10, 20] [30, 40] [20, 30]
[]
```

A range past the end of the list stops the program with an index error. See [list](../collections/list.md) and [str](../text/str.md#slicing).

## Not finished

- Printing a range, `print(0..5)`, is not lowered yet.
- A range has no `len`, `start` or `end`: it is a value to test, walk or slice with, not a record to read.
- `(a..b step s).iter()` ignores the step; use `for` with `step`.
- A range kept in a variable cannot be the source of a `for` yet; write the range in the loop head.

## Related

[Ranges in the guide](../../../guide/control-flow/ranges.md), [Range operators](../../../reference/operators/ranges.md), [iter](../collections/iter.md), [int](./int.md)
