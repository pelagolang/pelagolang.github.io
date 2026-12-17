---
title: Concurrency keywords
description: "scope, spawn, chan and select: the words of tasks and channels."
---

| Word | Kind | Meaning | Read more |
| --- | --- | --- | --- |
| `scope` | soft | A group of tasks that all end before the block does. Special only before a name and a block: `scope s { ... }`. | [Scopes](../../guide/concurrency/scopes.md) |
| `spawn` | soft | Starts a task. | [Tasks](../../guide/concurrency/tasks.md) |
| `chan` | soft | Creates a channel: `const (tx, rx) = chan<int>()`. | [Channels](../../guide/concurrency/channels.md) |
| `select` | soft | Waits on several channels or timers at once. | [select](../../guide/concurrency/select.md) |

## Related

[Concurrency](../../guide/concurrency/index.md), [All keywords](./index.md)
