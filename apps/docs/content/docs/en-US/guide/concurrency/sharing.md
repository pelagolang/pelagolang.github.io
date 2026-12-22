---
title: Sharing state
description: "lock, rwLock, once, atomic, semaphore and barrier: safe shared values, with with-only access, sequentially consistent atomics, permits and barriers."
---

Most programs need only tasks and channels. When tasks must share a value, library types make that safe, also when [`workers(n)`](./runtime.md#several-workers) runs the tasks on several threads at once. `copy handle` gives another handle to the same value, and each task takes its own.

## lock

`lock(value)` holds a value that one task changes at a time. The only way in is `with`, which gives a closure a temporary `inout` and releases the lock when the closure returns, so a lock cannot be forgotten. `withWhen(ready, f)` waits until `ready(value)` is true first.

## rwLock

`rwLock(value)` lets many tasks read at once and one at a time change. `read(f)` gives the closure the value alongside other readers. `write(f)` gives it a temporary `inout` with nobody else inside. A waiting writer goes before new readers.

```pelago
fn main() {
    const scores = rwLock([1, 2])
    scores.write(v ~> { v.push!(3) })
    print(scores.read(v ~> v.len()))
}
```

```text
3
```

## once

`once<T>()` holds a value that is made the first time it is asked for, and only then. `get(make)` calls `make` if nobody has yet, and gives the value. Other tasks that ask meanwhile wait for it.

```pelago
fn main() {
    const config = once<int>()
    print(config.get(() ~> 40 + 2))
    print(config.get(() ~> 7))
}
```

```text
42
42
```

## atomic

`atomic(n)` holds an `int` that tasks read and change without a lock:

| Method | Meaning |
| --- | --- |
| `load()` | Read the value. |
| `store(v)` | Write the value. |
| `add(d)` | Add `d`; returns the old value. |
| `swap(v)` | Replace; returns the old value. |
| `compareSwap(expected, desired)` | Store `desired` only if the value is still `expected`; says whether it did. |

Every operation is sequentially consistent; there are no weaker orders to pick from.

```pelago
fn main() {
    const total = lock(0)
    const hits = atomic(0)
    scope s {
        for i of 1..4 {
            const t = copy total
            const h = copy hits
            s.spawn(() ~> {
                t.with(n ~> { n += i })
                h.add(1)
            })
        }
    }
    print(total.with(n ~> n), hits.load())
    print(hits.compareSwap(3, 10), hits.compareSwap(3, 11), hits.swap(0), hits.load())
}
```

```text
6 3
true false 10 0
```

## shared

`shared(value)` holds data that is only **read** after it is built, counted across tasks. `copy handle` gives another handle, `get()` gives the value, and the data is released when the last handle goes away. Use it for configuration or a lookup table that many tasks read.

```pelago
fn main() {
    const cfg = shared([1, 2, 3])
    const c2 = copy cfg
    const t = spawn([sink c2] ~> c2.get().len())
    print(t.join!!(), cfg.get())
}
```

```text
3 [1, 2, 3]
```

## semaphore and barrier

`semaphore(n)` limits how many tasks do something at once: `acquire` waits for a permit and `release` returns one. `barrier(n)` holds tasks until all `n` have called `wait()`.

A task waiting on a lock, `once`, semaphore or barrier is parked, not polling.

## Edge cases

- Each atomic operation is a call into the runtime today.
- A lock cannot be left held: `with` always releases it.

## Related

- [Channels](./channels.md), [Scopes](./scopes.md), [The runtime](./runtime.md)
