---
title: std.ffi
description: "Helpers for calling C: the C type names, C strings, reading and writing memory by address, and errno."
---

```text
import std.ffi
```

`std.ffi` is what a binding to a C library keeps needing. A foreign function is declared with [`ext "C" fn`](../../../reference/declarations/foreign-functions.md); this module holds the rest. A program that calls C runs only natively (the interpreter cannot call foreign code).

## C type names

The names read like the C header and stay right on every target.

| Name | Is | Notes |
| --- | --- | --- |
| `cint`, `cuint` | `int32`, `uint32` | C's `int` and `unsigned`. |
| `cchar`, `cuchar` | `int8`, `uint8` | |
| `cshort`, `cushort` | `int16`, `uint16` | |
| `clonglong`, `culonglong` | `int64`, `uint64` | |
| `clong`, `culong` | 32 bits on Windows, 64 bits on Linux and macOS | The one that differs between systems. |
| `clongdouble` | depends on the target | `long double`, with `toLongDouble` and `fromLongDouble`. See [Foreign functions](../../../reference/declarations/foreign-functions.md#128-bit-numbers-vectors-and-long-double). |
| `mingwlongdouble` | x86-64 Windows only | MinGW's 80-bit `long double`, with `toMingwLongDouble` and `fromMingwLongDouble`. |
| `csize`, `cssize` | `uint64`, `int64` | `size_t` and `ssize_t` (the targets have 64-bit addresses). |

## Text for C

| Function | Result | Notes |
| --- | --- | --- |
| `ffi.cstr(text)` | `cstring?` | A zero-terminated copy of the text, or `none` when it holds a zero byte (C would read only the part before it). |
| `cs.ptr()` | `ptr` | The address of the first byte, for a `ptr` parameter. Valid while `cs` lives; it frees its memory when it goes out of scope. |
| `cs.len()` | `int` | The length in bytes, without the zero. |
| `ffi.fromC(p)` | `string` | `unsafe fn`. Copies the bytes from `p` up to the first zero. |

## Memory by address

| Function | Result | Notes |
| --- | --- | --- |
| `ffi.read<T>(p, offset)` | `T` | `unsafe fn`. The value of type `T` at `p` plus `offset` bytes. |
| `ffi.write<T>(p, offset, value)` | `void` | `unsafe fn`. Stores the value there. |
| `ffi.sizeOf<T>()` | `int` | The size of a `T` in bytes; for a [`@c struct`](../../../reference/declarations/foreign-functions.md), what C's `sizeof` says. |
| `ffi.alignOf<T>()` | `int` | The alignment of a `T` in bytes. |

## Null, addresses and blocks

| Function | Result | Notes |
| --- | --- | --- |
| `ffi.nullPtr()` | `ptr` | C's `NULL`. |
| `ffi.nullFn<T>()` | `T` | `unsafe fn`. C's `NULL` where a function pointer goes; `T` is the C function pointer type. |
| `ffi.address(x!)` | `ptr` | `unsafe fn`. The address of a variable, such as an `ext "C" var`. |
| `ffi.isNull(p)` | `bool` | Check what a foreign function gives before you read through it. |
| `ffi.offset(p, bytes)` | `ptr` | `unsafe fn`. The address `bytes` past `p`, or before it when negative. Nothing checks it. |
| `ffi.data(xs)` | `ptr` | `unsafe fn`. The first element of a list or slice, for C to read. Valid while the list lives and does not grow. |
| `ffi.dataMut(xs!)` | `ptr` | `unsafe fn`. The same, for C to write. C must stay inside `xs.len()` elements. |
| `ffi.buffer(size)` | `buffer` | A zeroed block of `size` bytes, freed when it goes out of scope. |
| `b.ptr()`, `b.len()` | `ptr`, `int` | The address and size of a buffer. |

Inside `unsafe`, operators do the same as `ffi.offset`: `p + n` and `p - n` move a `ptr` by `n` bytes, `+=` and `-=` move a `var`, and `p - q` is the number of bytes between two pointers. A `ptr` has no element type, so the count is always in bytes. `n + p` is not accepted.

## Atomics

| Function | Result | Notes |
| --- | --- | --- |
| `ffi.atomicLoad<T>(p)` | `T` | `unsafe fn`. Reads the number at `p`. |
| `ffi.atomicStore<T>(p, value)` | `void` | `unsafe fn`. Stores `value`. |
| `ffi.atomicSwap<T>(p, value)` | `T` | `unsafe fn`. Stores `value` and gives what was there. |
| `ffi.atomicCas<T>(p, expected, desired)` | `T` | `unsafe fn`. Stores `desired` only when the number equals `expected`; gives what was there. |
| `ffi.atomicAdd<T>(p, delta)` | `T` | `unsafe fn`. Adds, wrapping around, and gives what was there. |

`T` is an integer of 1, 2, 4 or 8 bytes, and `p` is a multiple of its size. All are sequentially consistent. They work with C's `_Atomic` numbers, also while C threads use them.

## The error number

`ffi.errno()` gives C's `errno` of this thread: what the last foreign call that failed left. Read it right after the call. (It uses `__errno_location` on Linux, `__error` on macOS and `_errno` on Windows.)

```text
import std.ffi

ext "C" fn strlen(s: ptr) -> ffi.csize
ext "C" fn abs(x: ffi.cint) -> ffi.cint

fn main() {
    if ffi.cstr("pelago") is some(s) {
        print(unsafe { strlen(s.ptr()) })   /// 6
    }
    print(unsafe { abs(-5) })               /// 5
    print(ffi.cstr("a\0b") is none)         /// true
}
```
