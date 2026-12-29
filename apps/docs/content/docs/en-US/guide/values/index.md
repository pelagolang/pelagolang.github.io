---
title: "Values and variables"
description: "Constants and variables, the basic types, strings with values inside, number arithmetic and conversions, one page each."
---

| Feature | What it covers | Page |
| --- | --- | --- |
| `const`, `var` | Naming a value, type inference, scope and shadowing. | [Constants and variables](./variables.md) |
| `int`, `float`, `bool`, `char`, `string` | The types you meet first, and how their literals are written. | [Basic types](./basic-types.md) |
| `#name`, `#(expr)` | Putting values into text. | [Strings with values inside](./strings.md) |
| `+ - * / %` | Arithmetic, division and what happens on overflow. | [Numbers and overflow](./numbers.md) |
| `to` and the conversion methods | Changing a value's type. | [Conversions](./conversions.md) |

## Constants and variables

`const` names a value that cannot change and `var` one that can. See [Constants and variables](./variables.md).

## Basic types

`int`, `float`, `bool`, `char` and `string`, plus sized and wide integers. See [Basic types](./basic-types.md).

## Strings with values inside

`#name` and `#(expression)`. See [Strings with values inside](./strings.md).

## Numbers

Division, remainder and mixing types. See [Numbers and overflow](./numbers.md).

### Overflow

Overflow stops the program unless you ask for something else. See [Numbers and overflow](./numbers.md#overflow).

## Tuples

A tuple groups values of different types, such as `(1, "two")`. See [Tuples](../types/tuples.md).

## Conditions

`if`, `unless` and `? :`. See [Control flow](../control-flow/index.md).

## Loops

`for`, `while` and `loop`. See [Control flow](../control-flow/index.md).
