---
title: Operator interfaces
description: "add, sub, mul, div, rem and neg: giving your own type the arithmetic operators."
---

```
pub interface add { fn add(self, other: Self) -> Self }
pub interface sub { fn sub(self, other: Self) -> Self }
pub interface mul { fn mul(self, other: Self) -> Self }
pub interface div { fn div(self, other: Self) -> Self }
pub interface rem { fn rem(self, other: Self) -> Self }
pub interface neg { fn neg(self) -> Self }
```

Each operator is backed by one interface: `+` by `add`, `-` by `sub`, `*` by `mul`, `/` by `div`, `%` by `rem` and unary `-` by `neg`. Implement the interface and the operator works on your type, with the `op=` form (`c += b`) too.

```pelago
struct v { n: int }

impl add for v {
    fn add(self, o: v) -> v = v { n: self.n + o.n }
}
impl sub for v {
    fn sub(self, o: v) -> v = v { n: self.n - o.n }
}
impl mul for v {
    fn mul(self, o: v) -> v = v { n: self.n * o.n }
}
impl div for v {
    fn div(self, o: v) -> v = v { n: self.n / o.n }
}
impl rem for v {
    fn rem(self, o: v) -> v = v { n: self.n % o.n }
}
impl neg for v {
    fn neg(self) -> v = v { n: 0 - self.n }
}

fn main() {
    const a = v { n: 7 }
    const b = v { n: 2 }
    print((a + b).n, (a - b).n, (a * b).n, (a / b).n, (a % b).n, (-a).n)
    var c = a
    c += b
    print(c.n)
}
```

```text
9 5 14 3 1 -7
9
```

## Another right-hand type or result

An `add`, `sub`, `mul`, `div` or `rem` impl may take a different type on the right and give a different type back. That is how `std.time` writes `d * 2` and `later - earlier`:

```pelago
struct len { n: int }
struct area { n: int }

impl mul for len {
    fn mul(self, k: int) -> len = len { n: self.n * k }
}
impl sub for area {
    fn sub(self, o: area) -> len = len { n: self.n - o.n }
}

fn main() {
    const a = len { n: 4 }
    print((a * 3).n)
    print((area { n: 9 } - area { n: 2 }).n)
}
```

```text
12
7
```

Two limits. A type has one impl of each operator interface, so `len * int` and `len * float` cannot both exist yet. And a type whose impl differs from `fn mul(self, other: Self) -> Self` does not satisfy a generic bound such as `T: mul`, which assumes `Self` on both sides.

The wrapping operators `+% -% *%`, the bit operators and `**` have no interface: they work on integers only.

## Related

[Interfaces](./index.md), [Operators](../../../reference/operators/index.md)
