---
title: "Functions"
description: "Declaring functions, parameters, access modes, closures, pipes and tail calls, one page each."
---

| Feature | What it covers | Page |
| --- | --- | --- |
| `fn` | Declaring, result types, `return`, single-expression bodies. | [Declaring functions](./declaring.md) |
| defaults, names, `...` | Optional, named and variable arguments. | [Parameters](./parameters.md) |
| `inout`, `sink` | How an argument is passed, and the short marks `!` and `!!`. | [Passing arguments](./access-modes.md) |
| `~>` | Closures and captures. | [Closures](./closures.md) |
| `\|>` | Feeding a value through steps. | [Pipes](./pipes.md) |
| `become` | A guaranteed tail call. | [Tail calls](../control-flow/tail-calls.md) |

## Declaring functions

See [Declaring functions](./declaring.md).

## Defaults, names and variable arguments

See [Parameters](./parameters.md).

## How arguments are passed

Every parameter is `let`, `inout` or `sink`. See [Passing arguments](./access-modes.md).

## Short spellings

`x!` means `inout x` and `x!!` means `sink x`. See [Passing arguments](./access-modes.md#short-spellings).

## Closures

Written `parameters ~> body`. See [Closures](./closures.md).

## Pipes

See [Pipes](./pipes.md).

## Tail calls

`become` turns a final call into a jump. See [Tail calls](../control-flow/tail-calls.md).
