---
title: Generics
description: "Type parameters on functions, structs and enums, bounds with : and +, where clauses, inference, and what is compiled."
---

Type parameters go in angle brackets. A bound says what the type has to support. Generic code is compiled once per type it is used with, so there is no run-time cost.

```pelago
struct stack<T> {
    items: [T]

    fn push(inout self, sink item: T) { self.items.push!(item) }
    fn size(self) -> int = self.items.len()
}

fn largest<T: order>(a: T, b: T) -> T {
    a > b ? copy a : copy b
}

fn main() {
    var s: stack<int> = stack { items: [] }
    s.push!(1)
    s.push!(2)
    print("#(s.size()) #(largest(3, 9)) #(largest(2.5, 1.5))")
}
```

```text
2 9 2.5
```

## Generic functions

`fn name<T>(...)` declares a type parameter. The compiler infers it from the arguments, so `largest(3, 9)` needs no `<int>`. Both arguments must be the same type:

```pelago error
fn big<T: order>(a: T, b: T) -> T = a > b ? a : b

fn main() {
    print(big(1, 2.5))
}
```

```text
main:4:18: error: this has type `{float}`, but `{integer}` is expected
```

## Copying a `T`

Generic code does not know what `T` will be, so it treats it as a value with one owner. Taking a `T` from somewhere that keeps it, such as a list element or a parameter you only read, needs `copy`. No bound is needed: each instance copies the way its type does, bytes for a number, a new buffer for a `string`, `clone` for a type that has one.

```pelago
fn first<T>(xs: [T]) -> T = copy xs[0]

fn main() {
    const names = ["ada", "linus"]
    print(first(names), first([4, 5]), names)
}
```

```text
ada 4 ["ada", "linus"]
```

## Generic types

Structs and enums take parameters too. When the compiler cannot infer the type, give it on the variable or at the construction.

```pelago
@derive(show)
struct wrap<T> {
    v: T
}

fn main() {
    print(wrap { v: "s" }, wrap<int> { v: 3 })
}
```

```text
wrap { v: "s" } wrap { v: 3 }
```

## Bounds

A bound is written `T: interface`. Several are joined with `+`. Inside the function you may use anything the bounds provide, such as `==` for `eq` and `<` for `order`.

```pelago
fn two<T: eq + order>(a: T, b: T) -> bool = a == b || a < b

fn main() {
    print(two(1, 2), two("b", "a"))
}
```

```text
true false
```

## Numeric code

Two bounds stand for whole families of numbers: `floating` is every float width (`float16` to `float256`) and `integer` is every integer width, signed and unsigned. Arithmetic works on `T`, and so do literals.

```pelago
fn area<T: floating>(r: T) -> T = r * r * math.pi

fn gcd<T: integer>(a: T, b: T) -> T {
    var x = a
    var y = b
    while y != 0 {
        const r = x % y
        x = y
        y = r
    }
    return x
}

fn main() {
    const wide: float128 = 2.0
    print(area(2.0), area(wide))
    print(gcd(48, 18))
}
```

```text
12.566370614359172 12.566370614359172953850573533118011
6
```

What a generic body may use:

| | `T: floating` | `T: integer` |
| --- | --- | --- |
| `+ - * / %`, `op=`, comparisons, `print` | yes | yes |
| unary `-`, `math.abs`, `math.signum` | yes | no, `T` may be unsigned |
| literals | float literals, rounded to `T` | `0` to `127`, which fits every width |
| `& \| ^ ~ << >>` and `+% -% *%` | no | yes |
| conversions | `n to T` from an integer | `to` to and from any integer, and to any float |

Both are built into the number types, so your own types cannot implement them. A single operator bound such as `T: mul` also works on numbers, but takes no literals. `**` is not available on a generic `T`.

### Bits and conversions

A `T: integer` has the bit operators, shifts and wrapping operators, and converts with `to`. The compiler knows the widths in each instance. Where a value does not fit the target, `to` stops the program with `stopped: arithmetic overflow`, like any other overflow. Outside generic code, `to` still only accepts conversions that cannot lose a value.

```pelago
fn pack<T: integer, U: integer>(high: T, low: T) -> U = (high to U) << 8 | (low to U)

fn main() {
    var two: uint8 = 2
    var port: uint16 = pack(two, two)
    print(port)
}
```

```text
514
```

## where clauses

A `where` after the signature moves the bounds out of the angle brackets, which reads better when there are many:

```pelago
fn pick<T, U>(a: T, b: U) -> T where T: order = copy a

fn main() {
    print(pick(1, "x"))
}
```

```text
1
```

## Edge cases

- The built-in collections are generic: `[T]`, `map<K, V>`, `set<T>`, `option`, `result`.
- A bound is checked where the generic function is called, with a message naming the missing interface.
- Methods called through a bound, such as `x.eq(y)`, `x.cmp(y)`, `x.hash()` and `x.clone()`, work for any type that provides them; see [Interfaces in core](../../library/core/interfaces/index.md).
- Variadic generics are not available, so a function takes a fixed number of type parameters.

## Related

- [Interfaces](./interface.md), [Structs](./struct.md), [Enums](./enum.md)
