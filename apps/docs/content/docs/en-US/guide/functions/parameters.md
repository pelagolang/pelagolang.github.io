---
title: "Parameters"
description: "Default values, named arguments and variadic parameters."
---

## Defaults and names

A parameter with a default can be left out, and any argument can be passed by name. Named arguments may come in any order.

```pelago
fn greet(name: string, greeting: string = "Hello") {
    print("#greeting, #name")
}

fn main() {
    greet("Ada")
    greet("Ada", greeting: "Hi")
    greet(greeting: "Hey", name: "Alan")
}
```

```text
Hello, Ada
Hi, Ada
Hey, Alan
```

A default is written after the type. It cannot refer to an earlier parameter.

```pelago error
fn f(a: int, b: int = a * 2) -> int = b

fn main() {}
```

```text
main:1:23: error: cannot find value `a` here
```

## Variable arguments

A final parameter written `...name: T` collects any number of values into a list-like `name`. A list is spread into it with `...xs`.

```pelago
fn total(...nums: int) -> int {
    var t = 0
    for n of nums { t += n }
    t
}

fn main() {
    const xs = [4, 5]
    print("#(total(1, 2, 3)) #(total()) #(total(...xs))")
}
```

```text
6 0 9
```

## Related

[Declaring functions](./declaring.md), [Passing arguments](./access-modes.md)
