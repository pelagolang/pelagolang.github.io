---
title: "Maps"
description: "Looking up, adding, removing and walking the keys of a map."
---

A map pairs keys with values: `map<K, V>`. It keeps the order in which keys were added.

```pelago
fn main() {
    var ages: map<string, int> = map { "ada": 36 }
    ages.insert!("alan", 41)
    print("#(ages.len()) #(ages.get("alan") ?? 0) #(ages.containsKey("grace"))")
    print("#(ages["ada"])")
    for name of ages.keys() { print(name) }
    print("#ages")
}
```

```text
2 41 false
36
ada
alan
{"ada": 36, "alan": 41}
```

## Reading a key

`get` returns an option. Indexing with `[]` is for keys you know are present: a missing key stops the program with `key not found`.

## Adding a key

Only `insert!` adds a key. `m[k] = v` changes an existing one and stops on a missing one, so a typo in a key cannot quietly create an entry.

```pelago
fn main() {
    var stock: map<string, int> = map { "apples": 3 }
    stock["apples"] += 1
    stock.insert!("pears", 2)
    print("#stock")
}
```

```text
{"apples": 4, "pears": 2}
```

## Walking

```pelago
fn main() {
    const m = map { "a": 1, "b": 2 }
    for k, v of m { print("#k=#v") }
}
```

```text
a=1
b=2
```

## Related

[Every map method](../../library/core/collections/map.md), [Sets](./sets.md)
