---
title: Lexical structure
description: "Source files, newlines and tokens: how Pelago text is split before it is parsed."
---

This section describes how Pelago source text is split into tokens.

## Source files

Source files are UTF-8 and end in `.pel`. A newline ends a statement; there are no semicolons. A statement can continue on the next line when the line ends in an operator, or when the next line starts with `.`, `|>`, `?` or `:` (as in method chains and conditionals). A `;` may separate two statements on one line.

## Parts

| Page | Covers |
| --- | --- |
| [Comments](./comments.md) | `///`, `///* *///`, `//~`, `//~* *~//`. |
| [Names](./names.md) | Identifiers and their relation to keywords. |
| [Numeric literals](./numbers.md) | Integers, floats, bases and `_`. |
| [Character and string literals](./text.md) | Quotes, escapes and `#` interpolation. |
| [Keywords](../keywords/index.md) | Hard and soft words. |

## Punctuation

Operators use the longest match, so `>>=` is one token. They are described in [Operators](../operators/index.md).
