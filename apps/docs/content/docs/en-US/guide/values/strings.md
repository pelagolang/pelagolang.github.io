---
title: "Strings with values inside"
description: "#name and #(expression) inside a string literal, and how to write a literal #."
---

`#name` puts a variable into a string and `#(expression)` puts in any expression.

```pelago
fn main() {
    const a = 6
    const b = 7
    print("#a times #b is #(a * b), literal \#")
}
```

```text
6 times 7 is 42, literal #
```

## Rules

- A literal `#` is written `\#`.
- `#(...)` takes an expression, so calls, operators and `? :` work inside it.
- Any value with a text form can be put in: numbers, `bool`, `char`, strings, options, results, lists, maps and tuples.

```pelago
fn main() {
    const xs = [1, 2]
    const found: int? = 3
    const none_yet: int? = none
    print("#xs #found #none_yet #((1, "two"))")
}
```

```text
[1, 2] some(3) none (1, "two")
```

## Related

[Strings](../collections/strings.md), [`string`](../../library/core/text/string.md), [Text literals](../../reference/lexical/text.md)
