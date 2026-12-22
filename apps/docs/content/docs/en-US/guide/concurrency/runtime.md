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

```pelago frag
fn main() {
    const w = workers(4)   /// the number of threads that run tasks
    println("#w threads run tasks")
}
```

Call it first thing in `main`, before the first `spawn`. It gives back the number of threads that run tasks: 1 where threads do not exist (the interpreter, and macOS for now) or when tasks already exist, so the same program runs everywhere. With more than one worker, tasks and `main` really run at the same time. What they share must go through channels, `lock`, `atomic` or `shared`, as before: the rules that stop two tasks from changing one variable already hold. Tasks stay on their own stacks and move between workers only when they wait.

Waiting costs a thread wake-up when the other side is on another worker, the same as with plain threads in other languages, so a program in which tasks pass many small messages back and forth is faster on one worker. Four CPU-bound tasks take about a third of the time on four cores.

## Not finished

Workers share one queue of tasks (no per-worker queues or stealing yet), and threads are not available on macOS yet.

## Related

- [Tasks](./tasks.md), [Channels](./channels.md), [Cleanup](../ownership/cleanup.md)
