---
title: Cancellation
description: "t.cancel(), s.cancel(), cancelled() and yield_now(): cooperative stopping with nothing unwound."
---

Stopping is cooperative: nothing unwinds. `t.cancel()` asks a task to stop, and the task sees `cancelled()` become true; `s.cancel()` does the same for every task of a scope, including ones started afterwards. A task that wants to stop early looks at `cancelled()` between steps. A cancelled task still has to be joined (or dropped) as usual. `yield_now()` lets other tasks run.

```pelago
fn main() {
    const t = spawn(() ~> {
        var n = 0
        while !cancelled() {
            n += 1
            yield_now()
        }
        n > 0
    })
    yield_now()
    t.cancel()
    print(t.join!!())
}
```

```text
true
```

## Cancelling a scope

`s.cancel()` reaches every task in the scope. A `select` arm, `case cancelled()`, can wake a task that is waiting; see [select](./select.md).

## Waits that end early

Cancelling a task ends two kinds of waiting at once, without the task having to look first:

- A call that waits on a socket, such as `accept!`, `read!` or `receiveFrom!`, returns an `io_error` of kind `interrupted`.
- `rx.recvOrCancel(deadline)` returns `none`. It is `recv` with two more ways out: the task is cancelled, or the deadline passes (nanoseconds on the monotonic clock; 0 means none). `cancelled()` tells the two apart.

A plain `recv`, `join!!` or `time.sleep` goes on waiting.

## Edge cases

- A task that never looks at `cancelled()` and never waits will run to its end.

## Related

- [Tasks](./tasks.md), [Scopes](./scopes.md), [select](./select.md)
