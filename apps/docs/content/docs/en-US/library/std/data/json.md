---
title: std.json
description: Parse and write JSON.
---

```text
import std.json
```

`json.parse(text)` returns a `json.value ! parse_error`. A `value` is one of:

| Case | Holds |
| --- | --- |
| `nothing` | JSON `null`. |
| `flag(value)` | A boolean. |
| `integer(value)` | An `int`: a number with no fraction or exponent that fits, so large ids stay exact. |
| `number(value)` | A `float`: every other number. |
| `text(value)` | A string. |
| `items(values)` | An array. |
| `fields(keys, values)` | An object. Keys keep the order they were written in. |

Methods on a `value`:

| Method | Result | Notes |
| --- | --- | --- |
| `get(key)` | `value?` | A field of an object. |
| `at(i)` | `value?` | An element of an array. |
| `size()` | `int` | Number of elements or fields. |
| `asNumber()`, `asText()`, `asBool()` | `float?`, `string?`, `bool?` | The content when the value has that kind. |
| `encode()` | `string` | Compact JSON text. |
| `pretty(indent)` | `string` | Indented JSON text; `indent` defaults to 2. |

```pelago
import std.json

fn main() {
    switch json.parse("{\"name\": \"Pelago\", \"tags\": [1, 2]}") {
        case ok(doc):
            print(doc.encode())
            const tags = doc.get("tags") ?? json.value.nothing
            print("#(tags.size()) tags, second is #((tags.at(1) ?? json.value.nothing).asNumber() ?? 0.0)")
        case err(e): print("bad: #(e.message)")
    }
    switch json.parse("{oops") {
        case ok(_): print("unexpected")
        case err(e): print("bad: #(e.message)")
    }
}
```

```text
{"name":"Pelago","tags":[1,2]}
2 tags, second is 2
bad: a key must be a string
```

## Large documents: `json.scan`

`json.parse` builds a `value` for every part of a document. `json.scan(text)` accepts the same text and fails with the same errors, but returns a `json.doc`: a compact form that is quicker to build and copies a string only when you ask for it. `scan` takes the text over, so copy it first if you still need it.

A value in a `doc` is named by its node number, an `int`. `root()` is the whole document.

| Method | Result | Notes |
| --- | --- | --- |
| `get(node, key)` | `int?` | The member of an object. |
| `at(node, i)` | `int?` | The element of an array. It walks the earlier ones, so loop with `first` and `after`. |
| `size(node)` | `int` | Number of elements or members. |
| `first(node)`, `after(node)` | `int` | The first child, and the node that follows. An object's children alternate key and value. |
| `asInt`, `asNumber`, `asText`, `asBool` | optional | The content when the node has that kind. |
| `isNull(node)` | `bool` | |
| `toValue(node)` | `value` | That part of the document as a `value`. |

```pelago
import std.json

fn main() {
    switch json.scan("{\"name\": \"Pelago\", \"tags\": [1, 2]}") {
        case ok(doc):
            const root = doc.root()
            print(doc.asText(doc.get(root, "name") ?? root) ?? "?")
            const tags = doc.get(root, "tags") ?? root
            var node = doc.first(tags)
            for i in 0..doc.size(tags) {
                print(doc.asInt(node) ?? 0)
                node = doc.after(node)
            }
        case err(e): print("bad: #(e.message)")
    }
}
```

```text
Pelago
1
2
```

## Typed decoding and encoding

For data with a known shape, describe it as a struct or enum and let the compiler write the code with `@derive(fromJson)` and `@derive(toJson)`. That has its own page: [Typed JSON](./json-typed.md), which also covers renaming fields and strict mode.
