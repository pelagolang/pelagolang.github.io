---
title: std.collections.deque
description: A queue with two ends.
---

```text
import std.collections.deque
```

`deque.deque<T>()` adds and takes at both ends in constant time (amortised) and reads any position.

```pelago
import std.collections.deque

fn main() {
    var q = deque.deque<int>()
    q.pushBack!(2)
    q.pushFront!(1)
    q.pushBack!(3)
    print(q)
    print(q.popFront!(), q.popBack!(), q.len())
}
```

```text
[1, 2, 3]
some(1) some(3) 1
```

| Call | What it does |
| --- | --- |
| `pushFront!(v)`, `pushBack!(v)` | Add at one end. |
| `popFront!()`, `popBack!()` | Take from one end; `none` when empty. |
| `front()`, `back()`, `get(i)` | Read without taking; `none` when there is nothing there. |
| `len()`, `isEmpty()`, `clear!()` | Size and emptying. |
| `toList()` | The values from front to back. |

Reading calls, `copy` and printing need a `T` that can be copied.
