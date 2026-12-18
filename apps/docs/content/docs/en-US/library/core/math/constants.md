---
title: Constants
description: "math.pi, math.tau, math.e and the other constants: their values and how they take the type of their use."
---

| Name | Value (first digits) | Meaning |
| --- | --- | --- |
| `math.pi` | 3.1415926535897932384626433832795028841971... | Archimedes' constant, the ratio of a circle's circumference to its diameter. |
| `math.tau` | 6.2831853071795864769252867665590057683943... | The full turn, `2 * pi`. |
| `math.e` | 2.7182818284590452353602874713526624977572... | Euler's number. |
| `math.halfPi` | 1.5707963267948966192313216916397514420985... | A quarter turn, `pi / 2`. |
| `math.quarterPi` | 0.7853981633974483096156608458198757210492... | An eighth of a turn, `pi / 4`. |
| `math.invPi` | 0.3183098861837906715377675267450287240689... | `1 / pi`. |
| `math.twoOverPi` | 0.6366197723675813430755350534900574481378... | `2 / pi`. |
| `math.invSqrtPi` | 0.5641895835477562869480794515607725858440... | `1 / sqrt(pi)`. |
| `math.twoOverSqrtPi` | 1.1283791670955125738961589031215451716881... | `2 / sqrt(pi)`. |
| `math.sqrt2` | 1.4142135623730950488016887242096980785696... | The square root of 2. |
| `math.invSqrt2` | 0.7071067811865475244008443621048490392848... | `1 / sqrt(2)`, also the sine of 45 degrees. |
| `math.sqrt3` | 1.7320508075688772935274463415058723669428... | The square root of 3. |
| `math.phi` | 1.6180339887498948482045868343656381177203... | The golden ratio, `(1 + sqrt(5)) / 2`. |
| `math.ln2` | 0.6931471805599453094172321214581765680755... | The natural logarithm of 2. |
| `math.ln10` | 2.3025850929940456840179914546843642076011... | The natural logarithm of 10. |
| `math.log2e` | 1.4426950408889634073599246810018921374266... | The base 2 logarithm of `e`. |
| `math.log10e` | 0.4342944819032518276511289189166050822943... | The base 10 logarithm of `e`. |
| `math.log2of10` | 3.3219280948873623478703194294893901758648... | The base 2 logarithm of 10. |
| `math.log10of2` | 0.3010299956639811952137388947244930267681... | The base 10 logarithm of 2. |

Each constant is stored with 100 digits and has no type of its own. Every use takes the type its context asks for and is rounded once, correctly (to nearest, ties to even), from the 100 digits: `float` by default, and `float16`, `float32`, `float128` or `float256` when the context says so. So `float128` gets its 34 digits and `float256` its 71 digits, and a `float` value is the same as before.

```pelago
fn main() {
    print(math.pi, math.tau, math.e)
    const wide: float256 = math.pi
    print(wide)
    const r = 2.0
    print(math.pi * r * r)
}
```

```text
3.141592653589793 6.283185307179586 2.718281828459045
3.1415926535897932384626433832795028841971693993751058209749445923078164
12.566370614359172
```

The same works for a constant of your own: a module-level `const` with no type annotation whose value is a float literal is width-polymorphic.

```pelago
const goldenish = 1.6180339887498948482045868343656381177203091798057628621354486227
fn main() {
    const x: float128 = goldenish
    print(x)
}
```

```text
1.6180339887498948482045868343656382
```

A use with no type in its context (an untyped `let`, or `math.pi * 2.0` alone) is a `float`. Constants used in generic code (`fn area<T>`) are not supported yet.

## Related

- [math](./index.md), [float](../primitives/float.md)
