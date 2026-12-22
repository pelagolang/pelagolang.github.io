---
title: The runtime
description: "How tasks run: stacks, parking and deadlock reports, ending the program, and what is not finished."
---

## Stacks

Every task, and every coroutine, runs on its own stack of 256 KiB, taken from a pool and reused. A page that cannot be accessed sits below each stack, so a task that recurses too deeply stops the program instead of overwriting other memory.

## Parking and deadlocks

A task that waits on a channel, lock, semaphore or barrier is parked, not polling. If every task is parked and nothing can wake one, the program stops with a deadlock report instead of hanging:

```text
deadlock: waiting for a value that nobody can provide
deadlock: waiting for a task to finish that nobody can provide
```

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

With more than one worker, tasks and `main` really run at the same time. What they share must go through channels, `lock`, `atomic` or `shared`, as before: the rules that stop two tasks from changing one variable already hold. A task moves to another worker only when it waits. A program still ends when `main` returns, and a deadlock is still reported.

## When more workers help

Waiting costs a thread wake-up when the other side is on another worker, as with plain threads in other languages. Measured on a 4-core x86-64 Linux machine:

| Program | 1 worker | Several workers | Rust with threads |
| --- | --- | --- | --- |
| Four CPU-bound tasks (recursive Fibonacci) | 0.68 s | 0.21 s (4) | 0.28 s |
| 200 000 messages there and back over channels | 0.02 s | 0.95 s (2) | 0.96 s |

So use `workers(n)` for tasks that compute, and keep one worker for tasks that mostly pass small messages. This is why one worker is the default.

## Where threads work

| System | Threads | Notes |
| --- | --- | --- |
| Linux, x86-64 and AArch64 | yes | Each thread keeps its own cache of freed memory, so allocating does not queue on one lock. |
| Windows, x86-64 and ARM64 | yes | Memory allocation and printing share one lock. |
| macOS 13 or later, Apple silicon | yes | Memory allocation and printing share one lock. |
| Interpreter (`--interp`) | no | Tasks take turns on one thread. |

Pelago does not use `libc` for any of this: it asks each system for threads directly.

The heap written in Pelago (`--heap=pelago`) is safe with threads, with one lock around it, so allocation-heavy threaded programs are much slower with it than with the default heap.

## Not finished

- Workers share one queue of tasks: there are no per-worker queues or work stealing yet, and one lock guards the scheduler.
- There is no parallel loop yet; start tasks in a `scope`.
- Only Linux has the per-thread memory cache.

## Related

- [Tasks](./tasks.md), [Channels](./channels.md), [Cleanup](../ownership/cleanup.md)
