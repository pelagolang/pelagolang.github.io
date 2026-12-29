---
title: "Errors and options"
description: "No exceptions and no null: options, results, the ? operator, helpers and stops, one page each."
---

Pelago has no exceptions and no null. Every way a function can fail or come back empty is in its type, so the compiler makes you deal with it.

- `T?` is an **option**: a value of type `T`, or `none`.
- `T ! E` is a **result**: a value of type `T`, or an error of type `E`.

| Topic | Page |
| --- | --- |
| A value that may be missing. | [Options](./options.md) |
| A call that may fail. | [Results](./results.md) |
| Handing a failure to the caller with `?`. | [Passing errors up](./propagation.md) |
| `or`, `map`, `mapErr` and the rest. | [Helpers](./helpers.md) |
| Faults that end the program. | [Stops](./stops.md) |

## Options

See [Options](./options.md).

## Results

See [Results](./results.md).

## Passing errors up with `?`

See [Passing errors up](./propagation.md).

## Helpers

See [Helpers](./helpers.md).

## Stops

See [Stops](./stops.md).
