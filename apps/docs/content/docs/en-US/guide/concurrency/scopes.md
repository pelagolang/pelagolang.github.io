---
title: Scopes
description: "scope: tasks that may borrow from the surrounding code, the wait at the end, and the rule that two tasks may not change the same variable."
---

A `scope` runs tasks that may borrow from the surrounding code, and it waits for all of them before it ends. Each task states which variables it changes.

```pelago
fn sum(xs: [int]) -> int {
    var t = 0
    for x of xs { t += x }
    t
}

fn main() {
    const xs = [1, 2, 3, 4, 5, 6]
    var left = 0
    var right = 0
    const mid = xs.len() / 2
    scope s {
        s.spawn([inout left] ~> left = sum(xs[..mid]))
        s.spawn([inout right] ~> right = sum(xs[mid..]))
    }
    print("#(left + right)")
}
```

```text
21
```

Both tasks read `xs` without moving it, because the scope cannot end before they do. Each changes a different variable.

## Variables of a block inside the scope

The scope waits for its tasks before the variables declared directly in it go away. A variable of a block *inside* it, such as a loop body or an `if`, is gone when that block ends, so a task has to take it with `sink`. Plain numbers, `bool` and `char` are copied and need nothing.

```pelago
fn main() {
    scope s {
        for i of 0..3 {
            const label = "job #(i)"
            s.spawn([sink label] () ~> print(label))
        }
    }
}
```

```text
job 0
job 1
job 2
```

## The compiler rejects shared changes

```pelago error
fn main() {
    var n = 0
    scope s {
        s.spawn([inout n] ~> n = 1)
        s.spawn([inout n] ~> n = 2)
    }
    print(n)
}
```

```text
main:5:24: error: `n` is captured by two tasks, and at least one of them changes or consumes it
```

Reading from several tasks is fine; changing or consuming from more than one is not.

## Why a scope instead of spawn

Plain `spawn` needs everything moved in because the task may outlive its creator. A scope guarantees the tasks finish first, so borrowing is safe. Prefer a scope for fork-and-join work on local data.

## Related

- [Tasks](./tasks.md), [Cancellation](./cancellation.md) (`s.cancel()`), [inout](../ownership/inout.md)
