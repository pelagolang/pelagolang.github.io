---
title: "Strings"
description: "Text as UTF-8: length, characters, searching, building, views and parsing."
---

A `string` is text stored as UTF-8. `len()` counts bytes, and `chars()` walks characters.

```pelago
fn main() {
    const word = "Pelago"
    print("#(word.len()) #(word.toUpper()) #(word.toLower())")
    print("#(word.contains("lag")) #(word.startsWith("Pe")) #(word.endsWith("go"))")
    print(word.replace("lag", "LAG"))
}
```

```text
6 PELAGO pelago
true true true
PeLAGo
```

## Bytes and characters

A character outside ASCII takes more than one byte, so the byte length and the number of characters differ. Text cannot be indexed by position; take a range or walk `chars()`.

```pelago
fn main() {
    const s = "héllo"
    print("#(s.len()) #(s.chars().count())")
    print(s[3..])
}
```

```text
6 5
llo
```

## Splitting and building

Joining pieces with `+` works for short text. For a long result, build a string in place with `pushStr!` and `pushChar!`.

```pelago
fn main() {
    for part of "a,b,c".split(",") { print(part) }

    var out = ""
    for i of 0..3 { out.pushStr!("#i;") }
    out.pushChar!('!')
    print(out)

    const parts: [string] = ["x", "y", "z"]
    print(parts.join(", "))
    print("a" + "b")
}
```

```text
a
b
c
0;1;2;!
x, y, z
ab
```

## Views

Text that is not stored by itself, such as the pieces returned by `split` or `trim`, has the type `str`, a view into another string. Most methods accept both. See [`str`](../../library/core/text/str.md).

## Numbers

`parseInt()` and `parseFloat()` return a [result](../errors/results.md), because the text may not be a number. See [Parsing](../../library/core/text/parsing.md).

## Related

[`string`](../../library/core/text/string.md), [Strings with values inside](../values/strings.md), [Regular expressions](../../library/std/data/regex.md)
