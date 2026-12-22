---
title: std.collections.btree
description: Sorted maps and sets.
---

```text
import std.collections.btree
```

`btree.btreeMap<K, V>()` and `btree.btreeSet<T>()` keep their keys in `cmp` order. The built-in `map` and `set` keep insertion order instead. Lookup, insert and remove take `O(log n)`.

```pelago
import std.collections.btree

fn main() {
    var m = btree.btreeMap<string, int>()
    m.insert!("pear", 2)
    m.insert!("apple", 1)
    m.insert!("fig", 3)
    print(m)
    print(m.first(), m.between("b", "g"))
    print(m.remove!("fig"), m.get("fig"))
}
```

```text
{apple: 1, fig: 3, pear: 2}
some(("apple", 1)) [("fig", 3)]
some(3) none
```

| Map call | What it does |
| --- | --- |
| `insert!(k, v)` | Sets the value; `true` when the key is new. |
| `get(k)`, `contains(k)`, `remove!(k)` | Look up, test, take out. |
| `first()`, `last()` | The entry with the smallest or largest key. |
| `entries()`, `keys()`, `values()` | Everything, in key order. |
| `between(lo, hi)` | The entries with `lo <= key < hi`. |
| `len()`, `isEmpty()`, `clear!()` | Size and emptying. |

A set has `insert!`, `remove!`, `contains`, `first`, `last`, `between`, `toList`, `len`, `isEmpty` and `clear!`.

## Ordering by name

`compare(a, b)` is always in scope and gives an `ordering` (`less`, `equal` or `greater`). `then` breaks ties and `reverse` turns it round.

```pelago
fn main() {
    print(compare(1, 2), compare("b", "a").reverse(), compare(3, 3).then(compare(1, 0)))
}
```

```text
less less greater
```
