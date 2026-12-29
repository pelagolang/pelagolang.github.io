---
title: Constants
description: "math.pi, math.tau, math.e and the other constants: their values and how they take the type of their use."
---

| Name | Value (first digits) | Meaning |
| --- | --- | --- |
| `math.pi` | 3.141592653589793238462643383279... | Archimedes' constant, the ratio of a circle's circumference to its diameter. |
| `math.tau` | 6.283185307179586476925286766559... | The full turn, `2 * pi`. |
| `math.e` | 2.718281828459045235360287471352... | Euler's number. |
| `math.halfPi` | 1.570796326794896619231321691639... | A quarter turn, `pi / 2`. |
| `math.quarterPi` | 0.785398163397448309615660845819... | An eighth of a turn, `pi / 4`. |
| `math.invPi` | 0.318309886183790671537767526745... | `1 / pi`. |
| `math.twoOverPi` | 0.636619772367581343075535053490... | `2 / pi`. |
| `math.invSqrtPi` | 0.564189583547756286948079451560... | `1 / sqrt(pi)`. |
| `math.twoOverSqrtPi` | 1.128379167095512573896158903121... | `2 / sqrt(pi)`. |
| `math.sqrtPi` | 1.772453850905516027298167483341... | The square root of pi. |
| `math.sqrt2` | 1.414213562373095048801688724209... | The square root of 2. |
| `math.invSqrt2` | 0.707106781186547524400844362104... | `1 / sqrt(2)`, also the sine of 45 degrees. |
| `math.sqrt3` | 1.732050807568877293527446341505... | The square root of 3. |
| `math.sqrt5` | 2.236067977499789696409173668731... | The square root of 5. |
| `math.cbrt2` | 1.259921049894873164767210607278... | The cube root of 2. |
| `math.phi` | 1.618033988749894848204586834365... | The golden ratio, `(1 + sqrt(5)) / 2`. |
| `math.silver` | 2.414213562373095048801688724209... | The silver ratio, `1 + sqrt(2)`. |
| `math.plastic` | 1.324717957244746025960908854478... | The plastic ratio, the real root of `x^3 = x + 1`. |
| `math.ln2` | 0.693147180559945309417232121458... | The natural logarithm of 2. |
| `math.ln10` | 2.302585092994045684017991454684... | The natural logarithm of 10. |
| `math.lnPi` | 1.144729885849400174143427351353... | The natural logarithm of pi. |
| `math.log2e` | 1.442695040888963407359924681001... | The base 2 logarithm of `e`. |
| `math.log10e` | 0.434294481903251827651128918916... | The base 10 logarithm of `e`. |
| `math.log2of10` | 3.321928094887362347870319429489... | The base 2 logarithm of 10. |
| `math.log10of2` | 0.301029995663981195213738894724... | The base 10 logarithm of 2. |
| `math.eulerGamma` | 0.577215664901532860606512090082... | The Euler-Mascheroni constant, the limit of `1 + 1/2 + ... + 1/n - ln(n)`. |
| `math.catalan` | 0.915965594177219015054603514932... | Catalan's constant, `1 - 1/9 + 1/25 - 1/49 + ...`. |
| `math.apery` | 1.202056903159594285399738161511... | Apery's constant, `zeta(3) = 1 + 1/8 + 1/27 + ...`. |
| `math.zeta2` | 1.644934066848226436472415166646... | `zeta(2) = pi^2 / 6`, the sum of `1 / n^2`. |
| `math.omega` | 0.567143290409783872999968662210... | The omega constant, the solution of `w * e^w = 1`. |
| `math.gauss` | 0.834626841674073186281429732799... | Gauss's constant, `1 / agm(1, sqrt(2))`. |
| `math.lemniscate` | 2.622057554292119810464839589891... | The lemniscate constant, `pi / agm(1, sqrt(2))`. |
| `math.champernowne` | 0.123456789101112131415161718192... | Champernowne's constant, `0.123456789101112...` (the whole numbers in order). |
| `math.copelandErdos` | 0.235711131719232931374143475359... | The Copeland-Erdos constant, `0.2357111317...` (the primes in order). |
| `math.liouville` | 0.110001000000000000000001000000... | Liouville's constant, the sum of `10^-(k!)`: `0.110001000000000000000001...`. |
| `math.khinchin` | 2.685452001065306445309714835481... | Khinchin's constant, the geometric mean of the terms of almost every continued fraction. |
| `math.glaisher` | 1.282427129100622636875342568869... | The Glaisher-Kinkelin constant, `exp(1/12 - zeta'(-1))`. |
| `math.mertens` | 0.261497212847642783755426838608... | The Meissel-Mertens constant, the limit of `1/2 + 1/3 + 1/5 + ... + 1/p - ln(ln(p))`. |
| `math.twinPrime` | 0.660161815846869573927812110014... | The twin prime constant, the product of `1 - 1/(p - 1)^2` over the odd primes. |
| `math.feigenbaumDelta` | 4.669201609102990671853203820466... | The first Feigenbaum constant, the limit ratio of successive period-doubling intervals. |
| `math.feigenbaumAlpha` | 2.502907875095892822283902873218... | The second Feigenbaum constant, the scaling factor of period doubling, written positive (many sources give it as `-2.5029...`). |

Each constant is stored with 1024 digits (1000 for the two Feigenbaum constants) and has no type of its own. Every use takes the type its context asks for and is rounded once, correctly (to nearest, ties to even), from the 1024 digits: `float` by default, and `float16`, `float32`, `float128` or `float256` when the context says so. So `float128` gets its 34 digits and `float256` its 71 digits, and a `float` value is the same as before.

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

The constants that take long computations (`khinchin`, `glaisher`, `mertens`, `twinPrime`) were computed three ways: with the Euler-Maclaurin and prime zeta methods in `tools/gen_math_constants.py`, with the `mpmath` library, and against the published OEIS digit tables; the three agree. `feigenbaumDelta` and `feigenbaumAlpha` have 1000 digits from two published tables that agree (OEIS and a 10,000-digit Arb-verified file); `feigenbaumAlpha` is the positive magnitude, which many sources write as `-2.5029...`.

Correct rounding: the stored text is within half a unit of its last digit, and `tools/gen_math_constants.py --sweep` checks that, for each constant, rounding the text gives the same float as rounding the exact value at every significand width from 2 to 3000 bits, so every width Pelago has (up to `float256`) is rounded correctly.

A use with no type in its context (an untyped `let`, or `math.pi * 2.0` alone) is a `float`. In generic code such as `fn area<T: floating>`, a constant takes the width of `T`.

## Related

- [math](./index.md), [float](../primitives/float.md)
