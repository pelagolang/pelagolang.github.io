---
title: Exported functions
description: "Build a shared or static library in Pelago and call it from C, Python and other languages."
---

`@export` marks a function that other languages can call, and `pelago build --lib` builds a shared library of them with a C header. `--lib=static` builds a [static library](#static-libraries) instead.

```text
/// calc.pel
@export
fn pel_add(a: int, b: int) -> int = a + b

@export("pel_half")
fn half(x: float64) -> float64 = x / 2.0
```

```text
pelago build --lib calc.pel
```

| System | Library | Header |
| --- | --- | --- |
| Linux | `libcalc.so` | `calc.h` |
| Windows | `calc.dll` | `calc.h` |
| macOS | `libcalc.dylib` | `calc.h` |

`-o` names the library, and the header is written beside it. `--target` and `--arch` build for another system.

## Calling it from C

```c
#include <stdio.h>
#include "calc.h"

int main(void) {
    printf("%lld %g\n", (long long)pel_add(2, 3), pel_half(3.0));
    return 0;
}
```

On Linux and macOS, link with the library and tell the program where to find it:

```bash
cc main.c -L. -lcalc -Wl,-rpath,. -o main
```

On Windows, `pelago build --lib` also writes an import library, `calc.lib`, beside `calc.dll`. Link with it, and keep the DLL beside the program:

```powershell
cl main.c calc.lib
```

MinGW takes the same `calc.lib`, or the DLL itself. You can also load the DLL with `LoadLibrary`.

## Static libraries

```text
pelago build --lib=static calc.pel
```

| System | Library | Link with it |
| --- | --- | --- |
| Linux | `libcalc.a` | `cc main.c libcalc.a -o main` |
| Windows | `calc.lib` | `cl main.c calc.lib advapi32.lib` |
| macOS | `libcalc.a` | `cc main.c libcalc.a -o main` |

The header is the same. The code is copied into the program that links it, so there is no library file to ship, and each Pelago static library carries its own copy of the runtime. The library sets itself up before `main` runs. With a C library other than glibc on Linux, the program's arguments are not available to Pelago code.

C objects and static libraries named with `@link` go into the archive beside the Pelago code. The system libraries that the code calls are yours to add to the link, such as `-lm`.

## Calling it from Python

```python
import ctypes

calc = ctypes.CDLL("./libcalc.so")
calc.pel_add.argtypes = [ctypes.c_int64, ctypes.c_int64]
calc.pel_add.restype = ctypes.c_int64
print(calc.pel_add(2, 3))
```

## What can be exported

A top-level function with a body, with any number of parameters. It has no type parameters, is not `async` and takes no `sink` parameter. Its symbol is the function's name, or the name given in `@export("name")`.

| Pelago | C parameter | C result |
| --- | --- | --- |
| `int`, `int64` | `int64_t` | `int64_t` |
| `int32`, `int16`, `int8` | `int32_t`, `int16_t`, `int8_t` | the same |
| `uint64`, `uint32`, `uint16`, `uint8` | `uint64_t`, `uint32_t`, `uint16_t`, `uint8_t` | the same |
| `float64`, `float32` | `double`, `float` | the same |
| `bool`, `ptr` | `bool`, `void *` | the same |
| a `@c struct` | the struct, by value | the same |
| a [C function pointer](./foreign-functions.md#c-function-pointers) | a function pointer type, declared in the header | the same |
| `string` | `const char *` | `char *`, which the caller frees |
| `slice<T>` | `const T *name, int64_t name_len` | not supported |
| `inout` `slice<T>` | `T *name, int64_t name_len` | not supported |

The header declares the `@c struct`s the functions use.

```text
@c
struct point {
    x: float64
    y: float64
}

@export
fn middle(points: slice<point>) -> point {
    var sum = point { x: 0.0, y: 0.0 }
    for p of points {
        sum.x += p.x
        sum.y += p.y
    }
    const n = points.len() to float64
    point { x: sum.x / n, y: sum.y / n }
}

@export
fn greet(name: string) -> string = "hello, " + name

@export
fn twice(inout xs: slice<int32>) {
    for i of 0..xs.len() {
        xs[i] = xs[i] * 2
    }
}
```

## Strings, slices and who owns them

- A `string` parameter is a zero-terminated text. The function gets its own copy, so the caller's memory is only read during the call. The text is not checked to be UTF-8, and the pointer must not be null.
- A `string` result is a new zero-terminated block. Give it back with the function the header declares beside it: `greet_free(text)` for `greet`. Do not call C's `free` on it.
- A slice is a view of the caller's elements, not a copy. With `inout` the function writes into them. A negative length stops the program.
- To return many values, take an `inout` slice that the caller allocated.

## Stops

A stop (integer overflow, an index out of range, `panic`, a failed check) inside an exported function ends the **whole process**, the C or Python host included. The message goes to standard error and the exit status is 1. Nothing is returned to the host and it cannot catch it. Output the host had buffered and not yet flushed can be lost. A stack overflow is not reported by the library: it is whatever the host does with a crash.

For an error the host should handle, return it: a status code, with the result written through an `inout` slice.

## Rules of a library

- One thread at a time runs Pelago code. Calls from several threads are safe and wait for each other, unless the library is [concurrent](#concurrent-libraries).
- Output from `print` is written when the outermost call returns.
- A library cannot start threads yet.
- C objects and static libraries named with `@link` are linked into a shared library too. On Linux, C code compiled with fixed addresses (`-fno-pic`) is refused: compile it with `-fPIC`.
- A `main` function is not run.

## Concurrent libraries

```text
pelago build --lib --concurrent calc.pel
```

With `--concurrent`, calls from several threads run at the same time instead of waiting for each other. It works for shared and static libraries.

Nothing then guards what the calls share, so the build is refused when an exported function reaches:

- a module `var`,
- tasks, channels, locks or generators that keep state in the scheduler,
- a value of the standard library that only one caller at a time can use.

A `const` holding `atomic` is how callers share a number. Everything a call creates for itself (lists, maps, text, arenas) is its own.

- `print` writes at once rather than when the call returns.
- On Linux the library uses the heap written in Pelago, so it is somewhat larger than the default build.
- The memory your program passes in is yours to guard: two calls that write one `inout` slice at once are a race.
