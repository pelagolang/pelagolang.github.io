---
title: Formatter
description: pelago fmt keeps code consistently laid out.
---

`pelago fmt` rewrites `.pel` files in place.

```sh
pelago fmt src
pelago fmt main.pel util.pel
```

```text
2 file(s), 1 reformatted, 0 skipped
```

## What it does

The formatter works on the token stream. It fixes indentation, removes trailing spaces, collapses runs of blank lines and puts one space after commas. It does not change comments.

A line longer than the width (100, or `fmt.width` in [`pelago.yaml`](./pelago-yaml.md)) is broken at its outermost `( )` or `[ ]` list, one element per line with a trailing comma. When there is no list to break, it is broken after a top-level `||`, `&&`, `??`, `+` or `-`. Lines that hold comments or long text, and lines nothing can shorten, are left as they are.

Before it writes a file, it checks that the result still means the same program. A file with syntax errors is left alone and reported as skipped.

## Checking in CI

`--check` changes nothing and exits with status 1 when any file would change:

```sh
pelago fmt --check src
```

## Standard input

`pelago fmt -` reads source from standard input and writes the result to standard output, which is how editors that format a buffer use it.

## Settings

The indentation width comes from the `fmt` section of [`pelago.yaml`](./pelago-yaml.md). The language server formats through the same code, so "format document" in an editor gives the same result as the command.
