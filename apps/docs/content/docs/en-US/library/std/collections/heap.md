---
title: std.collections.heap
description: A priority queue.
---

```text
import std.collections.heap
```

`heap.binaryHeap<T>()` gives back the **largest** value first. `heap.smallestFirst<T>()` makes one that gives the smallest first. `T` needs an order (`cmp`).

```pelago
import std.collections.heap

fn main() {
    var h = heap.binaryHeap<int>()
    h.pushAll!([2, 9, 4])
    print(h.pop!(), h.peek(), h.len())
    var low = heap.smallestFirst<string>()
    low.push!("pear")
    low.push!("apple")
    print(low.pop!())
}
```

```text
some(9) some(4) 2
some("apple")
```

| Call | What it does |
| --- | --- |
| `push!(v)` | Adds a value, in `O(log n)`. |
| `pushAll!(list)` | Adds a list of values, in `O(n)` overall. |
| `pop!()` | Takes the next value; `none` when empty. |
| `peek()` | Reads it without taking (needs a `T` that can be copied). |
| `len()`, `isEmpty()`, `clear!()` | Size and emptying. |

Values that compare equal come out in no particular order.
