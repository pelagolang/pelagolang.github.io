---
title: "Slices"
description: "Taking part of a list or a string with a range, windows that change a list in place, and what stops the program."
---

`xs[a..b]` is the part from `a` up to but not including `b`. `a..=b` includes `b`, and either end may be left out.

```pelago
fn main() {
    const xs = [10, 20, 30, 40]
    print("#(xs[2..]) #(xs[..2]) #(xs[1..3]) #(xs[1..=2])")
    print("#(xs[4..])")
}
```

```text
[30, 40] [10, 20] [20, 30] [20, 30]
[]
```

A range that reaches past the end stops the program with `stopped: slice out of range`.

```pelago exit
fn main() {
    const xs = [1, 2, 3]
    print("#(xs[2..9])")
}
```

```text
stopped: slice out of range
```

## Windows

A function can take a window of a list, written `[T..]`, and change it in place. The caller repeats `inout` at the call. See [Slices](../../library/core/collections/slice.md) for the rules.

```pelago
fn bump(inout w: [int..]) {
    w[0] += 100
}

fn main() {
    var xs = [1, 2, 3]
    bump(inout xs[1..])
    print("#xs")
}
```

```text
[1, 102, 3]
```

## Text

Text is sliced by byte position, and a cut through the middle of a character stops the program with `stopped: slice splits a character`. See [Strings](./strings.md).

## Related

[`[T..]` and `slice<T>`](../../library/core/collections/slice.md), [Ranges](../control-flow/ranges.md)
