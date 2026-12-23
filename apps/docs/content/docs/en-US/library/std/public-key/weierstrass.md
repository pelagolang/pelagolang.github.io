---
title: std.weierstrass
description: The NIST curves and ECDSA over them.
---

```text
import std.weierstrass
```

The curve code under [`std.p256`](./p256.md) and [`std.p384`](./p384.md). Programs want those two.

`new(p, n, b, gx, gy)` describes a curve `y^2 = x^3 - 3x + b` from hex constants. `publicKey`, `shared`, `sign` and `verify` take that curve first and otherwise work as in `std.p256`.
