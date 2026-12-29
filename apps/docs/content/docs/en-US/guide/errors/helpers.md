---
title: "Helpers"
description: "The small methods on options and results: fallbacks, tests and transforms."
---

| Helper | On | Meaning |
| --- | --- | --- |
| `isSome()`, `isNone()` | option | Test it. |
| `isOk()`, `isErr()` | result | Test it. |
| `unwrapOr(x)`, `??` | option | The value, or `x`. |
| `or(x)` | result | The value, or `x`. |
| `map(f)` | both | Transform the value inside. |
| `mapErr(f)` | result | Transform the error. |
| `orErr(e)` | option | Turn `none` into the error `e`. |

```pelago
fn lookup(xs: [int], v: int) -> int ! string {
    const found: int? = xs.first()
    found.orErr("nothing for #v")
}

fn main() {
    print("#("x".parseInt().or(-1))")
    print("#(lookup([], 7).isErr())")

    const r: int ! string = ok(2)
    print("#(r.map(x ~> x * 2).or(0))")
}
```

```text
-1
true
4
```

`??` works on options only. On a result use `or`.

```pelago error
fn main() {
    const r: int ! string = err("e")
    print(r ?? 5)
}
```

```text
`??` needs an option on the left
```

## Related

[`option`](../../library/core/options/option.md), [`result`](../../library/core/options/result.md)
