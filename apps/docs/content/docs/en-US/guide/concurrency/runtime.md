---
title: The runtime
description: "How tasks run: stacks, parking and deadlock reports, workers and parallel loops, and what is not finished."
---

## Stacks

Every task, and every coroutine, runs on its own stack of 256 KiB. Only the memory it uses is taken from the system, on Windows too. A page that cannot be accessed sits below each stack, so a task that recurses too deeply stops the program instead of overwriting other memory.

A task that needs more says so when it starts, with `stack:` and a size in bytes. It works on `spawn` and on a scope's `spawn`:

```pelago
fn depth(n: int) -> int {
    if n == 0 { return 0 }
    const below = depth(n - 1)
    below + 1
}

fn main() {
    print(spawn(~> depth(15000), stack: 4 << 20).join!!())
}
```

```text
15000
```

The size is rounded up to 64 KiB. Stacks of 256 KiB are kept in a pool and reused; other sizes are given back when the task ends. The interpreter (`pelago run --interp` and `pelago test`) stops a task at 20,000 calls deep, whatever its stack size.

## Parking and deadlocks

A task that waits on a channel, lock, semaphore or barrier is parked, not polling. What it waits for wakes it and not the others, so thousands of waiting tasks cost little. Tasks that can go on run in the order they became able to. If every task is parked and nothing can wake one, the program stops with a deadlock report instead of hanging:

```text
deadlock: waiting for a value that nobody can provide
deadlock: waiting for a task to finish that nobody can provide
```

## Waiting on sockets

A task that waits on a [socket](../../library/std/net/index.md) is parked too. On Linux and macOS the scheduler asks the system for socket news itself: an idle worker sleeps until news comes, and busy workers look now and then, so sockets are served while other tasks compute. On Windows one of the waiting tasks does the asking, through a completion port.

## Ending the program

Returning from `main` ends the program. A task that was started with a plain `spawn` and never joined is abandoned at that point: it does not keep running after `main`. Join what you need, or start it inside a `scope`, which always waits.

## Several workers

By default tasks run one at a time on one thread. `workers(n)` runs them on `n` operating system threads, `main`'s own and `n - 1` more, so CPU-bound tasks use several cores:

```pelago
fn main() {
    const w = workers(4)   /// the number of threads that run tasks
    print(w >= 1)
}
```

```text
true
```

Call it in `main` before the first `spawn`. It gives back the number of threads that run tasks, at most 62. The answer is 1 when threads do not exist (the interpreter), when tasks or workers already exist, or when the system refuses to start a thread, so the same program runs everywhere.

With more than one worker, tasks and `main` really run at the same time. What they share must go through channels, `lock`, `atomic` or `shared`, as before: the rules that stop two tasks from changing one variable already hold. Each worker has its own queue of tasks that can go on, and a worker with nothing to do takes tasks from the queues of busy ones, so a task may continue on a different worker after it waits. A program still ends when `main` returns, and a deadlock is still reported.

A module `var` would be seen by every thread, so a program that calls `workers` cannot declare one. Make shared state a module `const` holding `atomic`, `lock` or `rwlock`. See [Module variables and threads](../../reference/declarations/constants-and-variables.md#module-variables-and-threads).

## Parallel loops

`par_for(n, body)` calls `body(i)` for every `i` from 0 up to, but not including, `n`, shares the calls among the workers, and returns once all of them have run:

```pelago
fn main() {
    workers(4)
    const squares = atomic(0)
    par_for(1000, i ~> { squares.add(i * i) })
    print(squares.load())
}
```

```text
332833500
```

With one worker it is a plain loop, in order. With several, the order is not fixed. The body runs on several threads at once, so the compiler lets it only read what it uses from outside: share results through `atomic`, `lock` or a channel. Write the closure in the call, or pass a named function. A closure kept in a variable is refused, both as the body and inside it, because it could change what it uses.

## When more workers help

Waking a sleeping thread costs time, so workers help with tasks that compute more than with tasks that only pass small messages. Measured on a 4-core x86-64 Linux machine:

| Program | 1 worker | Several workers | Rust with threads |
| --- | --- | --- | --- |
| Four CPU-bound tasks (recursive Fibonacci) | 0.68 s | 0.21 s (4) | 0.28 s |
| 200 000 messages there and back over channels | 0.03 s | 0.06 s (2) | 0.96 s |

So use `workers(n)` for tasks that compute. Tasks that mostly pass small messages do as well or better on one worker, which is why it is the default.

## Where threads work

| System | Threads | Memory |
| --- | --- | --- |
| Linux, x86-64 and AArch64 | yes | Each thread keeps its own cache of freed memory. |
| Windows, x86-64 and ARM64 | yes | Threads rarely wait for each other: freed blocks are kept in 16 lists, each with its own lock. |
| macOS 13 or later, Apple silicon | yes | As on Windows. |
| Interpreter (`--interp`) | no | Tasks take turns on one thread. |

Pelago does not use `libc` for any of this: it asks each system for threads directly.

## Not finished

- With several workers each channel has its own lock, and a value sent to a receiver that is already waiting is handed straight to it. Parking and waking tasks, and `lock`, `rwLock` and the other ways to wait, still share one scheduler lock.
- Tasks that keep waiting for each other on several workers can pay for both locks: two tasks passing messages back and forth, or many more waiting tasks than workers, are somewhat slower than when everything shared one lock.

## Related

- [Tasks](./tasks.md), [Channels](./channels.md), [Cleanup](../ownership/cleanup.md)
