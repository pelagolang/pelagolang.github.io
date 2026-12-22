---
title: char
description: "One Unicode scalar value: literals, escapes, the classification methods, conversions and what is ASCII-only."
---

A `char` holds one Unicode scalar value: any code point from `U+0000` to `U+10FFFF` except the surrogate range. It is a single character, not a byte and not a string. The text type [`string`](../text/string.md) is UTF-8, and `s.chars()` decodes it into `char` values.

## Writing a value

A character literal is written in single quotes and holds exactly one character.

| Literal | Value |
| --- | --- |
| `'a'`, `'é'`, `'語'` | The character itself. |
| `'\n'` `'\t'` `'\r'` `'\0'` | Newline, tab, carriage return, NUL. |
| `'\\'` `'\''` | Backslash and single quote. |
| `'\u{e9}'` | A code point by number, in hexadecimal. |

Two or more characters between single quotes is the error ``a character literal holds exactly one character, like 'a'``. Use a string for text. Inside a `#( )` hole of a string you cannot write a quote-bearing literal, so put the `char` in a `const` first.

```pelago
fn main() {
    const a = 'a'
    const tab = '\t'
    const e = '\u{e9}'
    print("#a #(a to int) #(tab to int) #e #(e to int)")
}
```

```text
a 97 9 é 233
```

## Methods

| Method | Result | Behaviour |
| --- | --- | --- |
| `isDigit()` | `bool` | `'0'` to `'9'` only. |
| `isUpper()` | `bool` | An uppercase character in any script (Unicode `Uppercase`). |
| `isLower()` | `bool` | A lowercase character in any script (Unicode `Lowercase`). |
| `isAlpha()` | `bool` | A letter in any script (Unicode general category L). |
| `isSpace()` | `bool` | Unicode `White_Space`: space, tab, line breaks, vertical tab, form feed, `U+00A0`, `U+3000` and the rest. |
| `toUpper()` | `char` | The uppercase form when it is a single character, otherwise the character itself (`'ß'` stays `'ß'`). |
| `toLower()` | `char` | The lowercase form when it is a single character, otherwise the character itself. |

`isDigit` stays `'0'` to `'9'`, so it is safe for reading numbers. The case methods use the simple one-to-one mappings and do not depend on a locale.

```pelago
fn main() {
    const e = '\u{e9}'
    const nbsp = '\u{a0}'
    print("#('q'.isAlpha()) #('Q'.isUpper()) #('7'.isDigit()) #(' '.isSpace())")
    print("#('q'.toUpper()) #('Q'.toLower()) #('7'.toUpper())")
    print("#(e.isAlpha()) #(e.toUpper()) #(nbsp.isSpace())")
}
```

```text
true true true true
Q q 7
true É true
```

## Comparison

`==`, `!=`, `<`, `>`, `<=` and `>=` compare code points, so `'a' < 'b'` and `'é' > 'z'` are both `true`. A `char` is `eq`, `order` and `hash`, so it can be a map key, a set member and a sort key. Ranges work: `c in 'a'..='z'`.

## Converting

| From | To | How |
| --- | --- | --- |
| `char` | `int` | `c to int` gives the code point. Lossless, so `to` accepts it. |
| `int` | `char` | Not allowed with `to`: not every integer is a scalar value. |
| `char` | text | `"#c"` or `print(c)`. |
| `char` | `string` | Build it with interpolation: `"#c"`. |

Arithmetic on characters goes through `int`: `(c to int) + 1` is the code point after `c`.

## Edge cases

- `'\0'` is a legal `char`. It has code point 0 and is not a terminator.
- `'\u{d800}'` (a surrogate) and anything above `'\u{10ffff}'` are not valid scalar values.
- `s.charCount()` counts characters, `s.len()` counts bytes. For `"é"` they are 1 and 2.

## Related

- [`str`](../text/str.md): `chars()`, `padLeft`, and everything else that takes a `char`.
- [`bool`](./bool.md), [`int`](./int.md)
- [Lexical structure](../../../reference/lexical/text.md): the full escape table.
