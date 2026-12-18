---
title: Character and string literals
description: "Character and string literals, escapes and #name interpolation."
---

A character literal is written in single quotes: `'a'`, `'\n'`, `'é'`. A string literal is written in double quotes and may span lines. Both support these escapes:

| Escape | Meaning |
| --- | --- |
| `\n` `\t` `\r` `\0` | Newline, tab, carriage return, NUL. |
| `\\` `\'` `\"` | Backslash and quotes. |
| `\#` | A literal `#` (in strings). |
| `\u{...}` | A Unicode code point, in hexadecimal. |

```pelago
fn main() {
    print("tab:\there, quote:\" hash:\# unicode:\u{e9}")
}
```

```text
tab:	here, quote:" hash:# unicode:é
```

## Interpolation

Inside a string, `#name` inserts a variable and `#(expression)` inserts the value of an expression, converted to text. An expression may itself contain strings.

```pelago
fn main() {
    const name = "Ada"
    print("#name has #(name.len()) letters, #("nested: #name")")
}
```

```text
Ada has 3 letters, nested: Ada
```

## Related

[char](../../library/core/primitives/char.md), [string](../../library/core/text/string.md), [Lexical structure](./index.md)
