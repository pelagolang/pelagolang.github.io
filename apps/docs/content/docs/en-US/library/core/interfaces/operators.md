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

`impl mul for v` is the same-type form: both sides and the result are `v`. Write type arguments to take another type on the right and to give another type back: `impl mul<int> for len` takes an `int`, and `impl sub<area, len> for area` takes an `area` and gives a `len`. The first argument is the right-hand type, the second the result (the type itself when left out). This is how `std.time` writes `d * 2`, `d * 1.5` and `later - earlier`.

```pelago
struct len { n: int }
struct area { n: int }

impl mul<int> for len {
    fn mul(self, k: int) -> len = len { n: self.n * k }
}
impl mul<float> for len {
    fn mul(self, k: float) -> len = len { n: (self.n to float * k).roundInt() }
}
impl sub<area, len> for area {
    fn sub(self, o: area) -> len = len { n: self.n - o.n }
}

fn main() {
    const a = len { n: 4 }
    print((a * 3).n, (a * 1.5).n)
    print((area { n: 9 } - area { n: 2 }).n)
}
```

```text
12 6
7
```

A type may have several impls of one operator; the checker picks by the type on the right, and says which types it takes when none fits. The same-type form can sit next to them. The method must match the written arguments, or the impl is an error.

A generic bound such as `T: mul` means the same type on both sides, so only an impl without arguments satisfies it. A bound with arguments names the right-hand type and the result, as an impl does: `T: mul<int, T>` is any `T` that can be multiplied by an `int` to give a `T`.

```pelago
struct metres { n: int }

impl mul<int> for metres {
    fn mul(self, k: int) -> metres = metres { n: self.n * k }
}

fn scale<T: mul<int, T>>(a: T, k: int) -> T {
    a * k
}

fn main() {
    print(scale(metres { n: 3 }, 4).n)
    print(scale(7, 6))
}
```

```text
12
42
```

The bound gives that one operator and nothing more: under `T: mul<int, T>`, `a * a` is an error, and `T` cannot be passed where `T: mul` is asked for. List each form the function needs: `where T: mul<int> + mul<float, int>`.

The wrapping operators `+% -% *%`, the bit operators and `**` have no interface: they work on integers only.

## Related

[Interfaces](./index.md), [Operators](../../../reference/operators/index.md)
