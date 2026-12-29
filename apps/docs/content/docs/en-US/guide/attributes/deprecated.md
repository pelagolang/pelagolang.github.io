---
title: "@deprecated"
description: "@deprecated: warn whoever still uses a name that is going away, and let pelago fix move them to the new one."
---

`@deprecated` marks a name as going away. Every use of it gets a warning. It never fails a build.

```pelago
fn add(a: int, b: int) -> int = a + b

@deprecated("use `add`", since: "0.3.0")
fn plus(a: int, b: int) -> int = add(a, b)

fn main() {
    print(plus(1, 2))
}
```

```text
3
```

The warning on the call reads:

```text
warning[W0201]: `plus` is deprecated since 0.3.0: use `add`
help: Write `add(1, 2)`
```

The message and `since:` are both optional. The message is one plain string, and `since:` is a version such as `"0.3.0"`.

## Where it can be written

On functions, methods, `struct`, `obj`, `enum`, `interface`, type aliases, constants, module variables, fields, cases and `pub import`. It is an error on anything else.

A moved or renamed name can stay behind as a re-export:

```text
@deprecated(since: "0.4.0")
pub import { reader: byteReader } = .readers
```

Here `.readers` declares `reader`, and `byteReader` is the old name. A longer explanation goes in the doc comment. `@deprecated` written only in a comment does nothing, so it gets its own warning.

## The quick fix

The body of the old declaration says what to write instead, so it cannot go stale. A fix is offered for:

| Old declaration | A use becomes |
| --- | --- |
| `fn old(a, b) = new(a, b)` | `new(x, y)` |
| a method `old(a) = self.new(a)` | `v.new(x)` |
| `type old = new`, `const old = new` | `new` |
| `pub import { new: old } = m` | `new` |

The body has to be one call that passes each parameter once, in order. Other arguments must be literals, and one method chain may follow (`new(a).ok()`). The new name must be declared beside the old one. Otherwise there is a warning and no fix.

```text
pelago fix --diff app    # show the changes
pelago fix app           # make them
```

## Where nothing is reported

- inside a declaration that is itself deprecated;
- in installed dependencies;
- in the `test` blocks and `tests/` folder of the package that declares the name;
- in code that `@derive` and other attributes generate.

If you cannot move yet, list the name in `pelago.yaml`:

```yaml
format: 1
deprecated:
  allow:
    - std.text.oldName
```

`pelago check --deny-deprecated` fails while any use is left, for CI.

## Related

- [W0201](../../reference/errors/W0201.md), [Attributes](./index.md)
