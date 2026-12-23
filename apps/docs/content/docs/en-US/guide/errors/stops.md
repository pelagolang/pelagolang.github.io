---
title: "Stops"
description: "Faults that end the program: overflow, an index out of range, assert and panic."
---

Some faults are bugs, not conditions to handle: integer overflow, division by zero, an index out of range, a failed `assert`, a call to `panic`. The program prints a message that names the place, ends and exits with a non-zero status. The message reads `file:line: stopped: reason`, for example `main:3: stopped: panic`.

```pelago exit
fn main() {
    assert(1 + 1 == 2)
    panic("something broke")
}
```

```text
stopped: panic
```

The sample above is shown without its place so that it reads the same wherever you run it; the real line begins with the file and line.

There is no way to catch a stop, and `deinit` and `defer` do not run. When a caller may reasonably want to react, return a [result](./results.md) instead. Use `assert(condition)` for conditions that must hold, and `panic("message")` for states that should be impossible.

## Related

[Faults](../../reference/semantics/faults.md), [Panic and `todo`](../../library/core/index.md)
