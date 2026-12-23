---
title: std.montgomery
description: Constant-time arithmetic modulo an odd number of any size.
---

```text
import std.montgomery
```

The arithmetic under [`std.p256`](./p256.md), [`std.p384`](./p384.md) and [`std.rsa`](./rsa.md). Programs want those three.

`new(bytes)` makes a modulus. `enter` puts a number into the form that `mul` and `pow` work in, and `leave` takes it out. `add`, `sub`, `reduce`, `less`, `equal`, `isZero` and `select` complete the set. Nothing depends on the value of a number or an exponent, except in `powPublic`.

```pelago
import std.montgomery

fn main() {
    const m = montgomery.new([97])
    const five = montgomery.enter(m, montgomery.fromBytes([5], montgomery.size(m)))
    const power = montgomery.leave(m, montgomery.pow(m, five, [3]))
    print(montgomery.toBytes(power, 1)[0])
}
```

```text
28
```
