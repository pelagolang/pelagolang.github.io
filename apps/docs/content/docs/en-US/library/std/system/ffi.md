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
