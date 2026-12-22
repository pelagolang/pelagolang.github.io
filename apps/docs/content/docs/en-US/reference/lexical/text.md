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

## Format specs

`#(expression:spec)` shapes the text. The spec is `[[fill]<^>][+][0][width][.precision][x|X|o|b][?]`, and each part is optional.

| Part | Meaning |
| --- | --- |
| `<`, `^`, `>` | Align left, centre or right in the width. A character before it is the fill. |
| `+` | Show the sign of a positive number. |
| `0` | Pad a number with zeros after its sign. |
| width | The least number of characters. Longer text is not cut. |
| `.precision` | Digits after the point of a float, or the most characters of a string. |
| `x` `X` `o` `b` | An integer in hexadecimal, octal or binary. A negative one keeps its `-`. |

```pelago
fn main() {
    const n = 42
    print("[#(n:6)] [#(n:<6)] [#(n:*^6)] [#(n:+06)]")
    print("#(n:x) #(n:b) #(3.14159:.2) [#("hello":.3)]")
}
```

```text
[    42] [42    ] [**42**] [+00042]
2a 101010 3.14 [hel]
```

## The debug form

`#(x:?)` shows a value as the programmer needs to see it: text is quoted and escaped, and a float keeps its point. A fill, an alignment and a width may come before the `?`.

Built-in values have it. A type of your own needs `@derive(debug)`, or its own `impl debug`.

```pelago
@derive(debug)
struct user { name: string, score: float }

fn main() {
    print("#("a\nb":?) #(2.0:?)")
    print("#(user { name: "Ada", score: 2.0 }:?)")
}
```

```text
"a\nb" 2.0
user { name: "Ada", score: 2.0 }
```

## Related

[char](../../library/core/primitives/char.md), [string](../../library/core/text/string.md), [Lexical structure](./index.md)
