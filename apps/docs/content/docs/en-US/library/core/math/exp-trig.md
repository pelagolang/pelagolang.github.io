---
title: Exponentials and trigonometry
description: "exp, ln, log, log2, log10, sin, cos, tan and their inverses: accuracy, special values and the method forms."
---

Every function here exists twice: `math.sin(x)` and `x.sin()` run the same code. They are written in Pelago, give the same bits on every target and in the interpreter, and are accurate to about one unit in the last place.

## Exponentials and logarithms

`exp(x)` is `e` to the power `x`. `ln(x)` is the natural logarithm, `log2` and `log10` use bases 2 and 10, and `log(x, base)` any other base.

```pelago
fn main() {
    print(math.exp(1.0), math.ln(2.0))
    print(math.log2(1024.0), math.log10(1000.0), math.log(81.0, 3.0))
    print(math.ln(0.0), math.ln(-1.0), math.exp(1000.0))
}
```

```text
2.718281828459045 0.6931471805599453
10 3 4
-inf nan inf
```

For any exponent, see [`pow`](./roots.md#pow).

## Trigonometry

Angles are in radians. `sin`, `cos` and `tan` stay accurate for very large angles.

```pelago
fn main() {
    print(math.sin(1.0), math.cos(1.0), math.tan(1.0))
    print(math.sin(math.pi), math.sin(1e22))
}
```

```text
0.8414709848078965 0.5403023058681398 1.5574077246549023
1.2246467991473532e-16 -0.8522008497671888
```

`math.sin(math.pi)` is not zero because `math.pi` is the nearest float to pi, not pi itself.

## Inverse functions

`asin`, `acos` and `atan` return angles. `atan2(y, x)` is the angle of the point (`x`, `y`), from -pi to pi; the method form is `y.atan2(x)`. `asin` and `acos` give NaN outside -1 to 1.

```pelago
fn main() {
    print(math.asin(0.5), math.acos(0.5), math.atan(1.0))
    print(math.atan2(1.0, -1.0), math.asin(2.0))
}
```

```text
0.5235987755982989 1.0471975511965976 0.7853981633974483
2.356194490192345 nan
```

## Other float types

`float32`, `float16`, `float128` and `float256` have the same methods. `float32` works them out in `float` and rounds once. For the others see [Wide and narrow floats](../wide-floats.md).

## Hyperbolic functions

`sinh`, `cosh` and `tanh` are methods too.

```pelago
fn main() {
    print(1.0.sinh(), 1.0.cosh(), 1.0.tanh())
}
```

```text
1.1752011936438014 1.5430806348152437 0.7615941559557649
```

## Related

- [math](./index.md), [Roots and powers](./roots.md), [float](../primitives/float.md)
