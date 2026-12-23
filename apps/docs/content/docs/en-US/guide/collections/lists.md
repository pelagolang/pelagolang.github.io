---
title: "Lists"
description: "Making a list, indexing, adding and removing, and the marks on methods that change it."
---

A list is an ordered, growable sequence. Its type is written `[T]` and a literal uses brackets. Indexes start at zero, and an index that is out of range stops the program with `stopped: index out of range` instead of reading stray memory.

```pelago
fn main() {
    var xs = [10, 20, 30, 40]
    print("#(xs[1]) #(xs.len())")

    xs.insert!(1, 15)
    print("#xs")
    print("#(xs.pop!() ?? 0)")
    print("#(xs.remove!(0))")
    xs.reverse!()
    print("#xs #(xs.reversed())")
    print("#(xs.isEmpty())")
}
```

```text
20 4
[10, 15, 20, 30, 40]
40
10
[30, 20, 15] [15, 20, 30]
false
```

## Changing and reading

Methods that change the list end in `!` at the call, such as `push!`, `pop!`, `insert!`, `remove!`, `sort!` and `reverse!`. Methods that only read have no mark. `first()`, `last()`, `get(i)` and `pop!()` return an option, because the list may be empty.

```pelago
fn main() {
    var xs = [3, 1, 2]
    xs.sort!()
    print("#xs #(xs.first()) #(xs.get(9)) #(xs.contains(2))")
}
```

```text
[1, 2, 3] some(1) none true
```

## Copies

A list has one owner. `copy xs` makes an independent one, and `==` compares contents.

```pelago
fn main() {
    var a = [1]
    var b = copy a
    b.push!(2)
    print("#a #b #(a == b)")
}
```

```text
[1] [1, 2] false
```

## Fixed size

`[0; 4]` with a count known at compile time makes a fixed-size [array](../../library/core/collections/array.md), `[int; 4]`. With a count only known at run time, `[0; n]` makes a list of `n` independent copies; a negative `n` stops the program. See [Repeating a value](../../library/core/collections/list.md#repeating-a-value-value-n).

## Related

[Every list method](../../library/core/collections/list.md), [`iter`](../../library/core/collections/iter.md), [Slices](./slices.md)
