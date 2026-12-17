---
title: box
description: "box<T>: one value on the heap with a single owner. get, set! and take!!, recursive types, copying and cleanup."
---

`box<T>` holds one value of type `T` on the heap and is itself a fixed-size handle. It has a single owner: there is no sharing between boxes. Because a handle has a known size, a type can contain a box of itself, which is how trees and lists are written.

```pelago
enum tree {
    leaf
    node(box<tree>, int, box<tree>)
}

fn sum(t: tree) -> int {
    switch t {
        case .leaf: 0
        case .node(l, v, r): sum(l.get()) + v + sum(r.get())
    }
}

fn main() {
    const t = tree.node(box(tree.leaf), 5, box(tree.leaf))
    print(sum(t))
}
```

```text
5
```

## Creating

`box(value)` allocates room for the value, moves it in and returns the handle. The type is inferred from the value, or written, as in `const b: box<int> = box(1)`.

## Methods

| Method | Returns | What it does |
| --- | --- | --- |
| `get()` | `T` | A view of the value inside. It can be read, and a field of it can be read or assigned through a `var` box. |
| `set!(value)` | | Releases the old value and puts a new one in. The box must be a `var`. |
| `take!!()` | `T` | Moves the value out, frees the block and consumes the box. |

```pelago
struct pt { x: int, y: int }

fn main() {
    const b = box(pt { x: 1, y: 2 })
    print(b.get().x)
    var c = box(5)
    c.set!(6)
    print(c.get())
    print(c.take!!())
}
```

```text
1
6
6
```

After `take!!` the box is gone: using it again is rejected when the program is checked, like any consumed value ([Moves](../../../guide/ownership/moves.md)).

## Copying and moving

Moving a box moves the handle only: one pointer, however large the value. `copy b` allocates a second block and copies the value into it, so the two boxes are independent.

```pelago
fn main() {
    var c = box(5)
    var d = copy c
    d.set!(9)
    print(c.get(), d.get())
}
```

```text
5 9
```

## Cleanup

Releasing a box releases its value, which runs the value's `deinit` if it has one, and then frees the block. `set!` does the same for the value it replaces. A box that is never released shows up as a leak under `pelago build --leak-check`.

## When to use a box

- A recursive type: a tree node, a linked list, a syntax tree.
- A large value moved between owners often: the handle is one word.

There is no shared box and no reference counting in `core` today. A type that needs many owners keeps its values in a [list](./list.md) or [map](./map.md) and refers to them by index or key.

## Related

[Boxes in the guide](../../../guide/ownership/box.md), [Cleanup](../../../guide/ownership/cleanup.md), [Enums](../../../guide/types/enum.md)
