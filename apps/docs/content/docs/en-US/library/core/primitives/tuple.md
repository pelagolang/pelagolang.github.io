---
title: tuple
description: "Tuples: fixed groups of values of different types, written (a, b). Fields, destructuring, comparison, copying and what is not finished."
---

A tuple groups a fixed number of values, each with its own type. It is written with parentheses and commas, and its type is the list of the component types: `(int, string)` is a pair of an `int` and a `string`. The size and the types are part of the type, so `(int, int)` and `(int, int, int)` are different types.

```pelago
fn main() {
    const t = (1, "a", 2.5)
    print(t.0, t.1, t.2)
    const (n, name, ratio) = t
    print(n, name, ratio)
}
```

```text
1 a 2.5
1 a 2.5
```

## Writing a value and a type

| Form | Meaning |
| --- | --- |
| `(a, b)` | A pair. Any expression can be a component. |
| `(a, b, c)` | A triple, and so on. |
| `(int, string)` | The type of a pair. |
| `(int, (int, string))` | Tuples nest. |

A tuple is built where it is written, so there is no constructor to call. A one-element tuple is not a useful shape: use the value itself.

## Fields

Components are numbered from `0`. `t.0` reads the first one, `t.1` the second, and so on. On a `var`, a component is assigned with `t.0 = x`. The index is part of the syntax, not a value: `t.i` with a variable `i` is not allowed, because the type of the result would depend on `i`. To go through values of one type, use a [list](../collections/list.md) or a [braid](../../../guide/braids.mdx).

```pelago
fn main() {
    var u: (int, int) = (3, 4)
    u.0 = 9
    print(u)
    const w: (int, (int, string)) = (1, (2, "z"))
    print(w.1.1)
}
```

```text
(9, 4)
z
```

An index past the end, `t.5` on a pair, is rejected when the program is checked.

## Destructuring

A tuple can be taken apart in a declaration. The pattern has the same shape as the value, and every name gets the matching component. Patterns nest. A tuple is also taken apart by a `switch` ([Tuples and structs in patterns](../../../guide/switch/structs-tuples.md)).

```pelago
fn divmod(a: int, b: int) -> (int, int) = (a / b, a % b)

fn main() {
    const (q, r) = divmod(17, 5)
    print(q, r)
    const (p, (x, y)) = (1, (2, "z"))
    print("#p #x #y")
}
```

```text
3 2
1 2 z
```

This is how a function returns several values: it returns a tuple and the caller takes it apart.

## Comparing

Tuples compare with `==`, `!=`, `<`, `<=`, `>`, `>=` when every component type does. Equality compares component by component. Ordering is lexicographic: the first components decide, and the second is looked at only when the first are equal.

```pelago
fn main() {
    print((1, "x") == (1, "x"))
    print((1, 2) < (1, 3), (2, 0) < (1, 9))
    print((1, 2) != (1, 2))
}
```

```text
true
true false
false
```

Lexicographic order makes a tuple a convenient sort key: `(lastName, firstName)` sorts by last name first.

## Copying and moving

A tuple is a value. Assigning it copies it, and changing the copy leaves the original alone.

```pelago
fn main() {
    const c = (7, 8)
    var d = c
    d.1 = 0
    print(c, d)
}
```

```text
(7, 8) (7, 0)
```

A tuple of values that own memory, such as strings or lists, moves as one. Moving it moves every component; see [Moves](../../../guide/ownership/moves.md). `copy t` makes a deep copy.

## Printing

`print(t)` and `"#t"` write the components in parentheses separated by `, `. Strings are quoted, so `(1, "a", 2.5)` prints as written.

## Tuples, structs and braids

- Use a tuple for a short-lived group: a return value, a map key, a sort key.
- Use a [`struct`](../../../guide/types/struct.md) when the parts have names or the type needs methods. `p.x` says more than `p.0`.
- Use a [braid](../../../guide/braids.mdx) for a fixed-size run with alternating types, written `(int, string; 3)`.

## Not finished

- A tuple type has no methods of its own. Compare, copy, print and take apart are all it offers.
- Printing a nested one-element tuple writes the inner value without the trailing comma.

## Related

[Tuples in the guide](../../../guide/types/tuples.md), [Compound types](../../../reference/types/compound.md), [Eq](../interfaces/eq.md), [Order](../interfaces/order.md)
