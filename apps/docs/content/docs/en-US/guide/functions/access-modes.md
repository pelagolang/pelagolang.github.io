---
title: "Passing arguments"
description: "The let, inout and sink access modes, why the call site repeats them, and the ! and !! marks."
---

Every parameter has an access mode, and the call site shows it when it matters:

| Mode | In the declaration | At the call | Meaning |
| --- | --- | --- | --- |
| `let` (the default) | `x: [int]` | `f(x)` | The function reads the value. It cannot change it. |
| `inout` | `inout x: [int]` | `f(inout x)` | The function changes your variable in place. |
| `sink` | `sink x: [int]` | `f(sink x)` | The function takes the value; you cannot use it afterwards. |

```pelago
fn bump(inout n: int) { n += 1 }

fn count(sink xs: [int]) -> int = xs.len()

fn main() {
    var n = 1
    bump(inout n)
    print("#n")

    const xs = [1, 2, 3]
    print("#(count(sink xs))")
}
```

```text
2
3
```

Because the call repeats `inout` and `sink`, you can read what a line of code can change without opening the function. Leaving it out is an error:

```pelago error
fn add(inout xs: [int]) { xs.push!(1) }

fn main() {
    var xs = [1]
    add(xs)
}
```

```text
main:5:9: error: the argument `xs` is changed in place; write `inout ...` at the call
```

Methods follow the same idea with a mark on the method name: `list.push!(x)` changes the receiver and `task.join!!()` uses it up. The rules behind each mode are in [Ownership](../ownership/index.md).

## Short spellings

`inout` and `sink` can also be written as a mark right after the name: `x!` means `inout x` and `x!!` means `sink x`. One bang changes, two bangs consume. The words and the marks mean exactly the same, and `pelago fmt` keeps whichever you wrote.

```pelago
fn bump(n!: int) { n += 1 }

fn count(xs!!: [int]) -> int = xs.len()

fn main() {
    var n = 1
    bump(n!)
    print("#n")

    const xs = [1, 2, 3]
    print("#(count(xs!!))")
}
```

```text
2
3
```

The marks work wherever a mode does: parameters, arguments, `for x! of xs`, `switch xs! { }`, patterns and closure captures such as `[total!, data!!] x ~> ...`. Writing both on one name (`inout x!`) is an error. In a function type the mark follows the parameter type: `fn(int!)` is `fn(inout int)` and `fn(string!!)` is `fn(sink string)`. A bang before `,` or `)` is a mark; a bang followed by a type is still a result type, so `fn(int!string)` takes a `result`.

## Related

[inout](../ownership/inout.md), [sink](../ownership/sink.md), [Read access](../ownership/read-access.md), [Call-site marks](../../reference/operators/call-site-marks.md)
