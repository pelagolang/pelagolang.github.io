---
title: Exported functions
description: "Build a shared library in Pelago and call it from C, Python and other languages."
---

`@export` marks a function that other languages can call, and `pelago build --lib` builds a shared library of them with a C header.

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

On Windows, keep the DLL beside the program. `pelago build --lib` writes no import library (`.lib`), so link against the DLL itself with MinGW, or load it with `LoadLibrary`.

## Calling it from Python

```python
import ctypes

calc = ctypes.CDLL("./libcalc.so")
calc.pel_add.argtypes = [ctypes.c_int64, ctypes.c_int64]
calc.pel_add.restype = ctypes.c_int64
print(calc.pel_add(2, 3))
```

## What can be exported

- A top-level function with a body. It takes no `inout` or `sink` parameter, has no type parameters and is not `async`.
- Its symbol is the function's name, or the name given in `@export("name")`.
- At most four parameters for now, each a number, a `bool` or a `ptr`. The result is one of these, or nothing.

| Pelago | C |
| --- | --- |
| `int`, `int64` | `int64_t` |
| `int32`, `int16`, `int8` | `int32_t`, `int16_t`, `int8_t` |
| `uint64`, `uint32`, `uint16`, `uint8` | `uint64_t`, `uint32_t`, `uint16_t`, `uint8_t` |
| `float64`, `float32` | `double`, `float` |
| `bool` | `bool` |
| `ptr` | `void *` |

## Rules of a library

- One thread at a time runs Pelago code. Calls from several threads are safe and wait for each other.
- Output from `print` is written when the outermost call returns.
- A stop, such as an integer overflow, ends the whole process, the host included.
- A library cannot start threads yet.
- A `main` function is not run.
