---
title: Foreign functions
description: "ext \"C\" fn: calling functions from libraries outside Pelago, the @link and @symbol attributes, the types C understands, and why every call needs unsafe."
---

```text
@link("library")
@symbol("exported_name")
ext "C" fn name(parameters) -> result
```

An `ext "C" fn` declares a function that lives in a library written in C (or anything with the C calling convention). It has no body. The program asks the system's loader for it by name when it starts; no import library and no linker are involved, so you can build for another system without its libraries at hand.

```pelago frag
@link("m")
ext "C" fn cos(x: float64) -> float64

@symbol("strlen")
ext "C" fn cStrLen(s: ptr) -> int

fn cosine(x: float64) -> float64 = unsafe { cos(x) }
```

Plain `ext fn` (no string) is something else: a function the compiler itself provides. Only the library uses it.

**Status:** being built target by target. The declaration and its checks work today; a program that calls a foreign function does not build yet.

## Libraries and names

- `@link("m")` names the library. A bare name becomes the system's file name: `libm.so.6` on Linux for `m`, `lib<name>.so` for others, `lib<name>.dylib` on macOS, `<name>.dll` on Windows. A name with a `.` or `/` is used as written. With no `@link` the function comes from the system's C library.
- `@symbol("name")` is the name the library exports, when it is not the Pelago name.
- A function that needs different libraries on different systems is declared inside `meta if target.os == ...`, with its own `@link` in each branch.

## Types

Only types C understands may appear in the signature: the sized integers up to 64 bits (`int8` to `int64`, `uint8` to `uint64`, `int`), `float32`, `float64`, `bool`, `char`, `ptr`, and no result (or `never`, for a function such as `exit`). Strings, lists, closures, `option`, `result`, windows and the wide numbers are refused. Parameters are passed by value: `inout` and `sink` are not supported yet.

A C variadic function ends its parameters with a bare `...`:

```pelago frag
ext "C" fn printf(fmt: ptr, ...) -> int32
```

## Unsafe

The compiler cannot see inside a foreign library, so every call must be inside an `unsafe { ... }` block or an `unsafe fn`. Overflow checks, bounds checks and the rest of Pelago's rules are unchanged; the block is where you promise the foreign code does what its signature says. Write one safe function around each foreign one and keep the `unsafe` there.
