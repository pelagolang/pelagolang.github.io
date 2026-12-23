---
title: std.ffi.library
description: "Load a shared library while the program runs, look its symbols up and call them."
---

`std.ffi.library` loads a shared library that the program can run without, such as a plugin. For a library the program always needs, declare its functions with [`@link`](../../../reference/declarations/foreign-functions.md) instead.

```text
import std.ffi.library

@indirect
ext "C" fn cosine(f: ptr, x: float64) -> float64

fn main() {
    switch library.open("libm.so.6") {
        case ok(m): {
            switch m.symbol("cos") {
                case some(at): print(unsafe { cosine(at, 0.0) })   /// 1
                case none: print("no cos")
            }
        }
        case err(why): print(why)
    }
}
```

| Item | What it does |
| --- | --- |
| `library.open(name) -> handle ! string` | Loads a library given by a path, or by a file name the system's loader searches for. |
| `handle.symbol(name) -> option<ptr>` | The address of a symbol, or `none` when the library has none of that name. |
| `handle.close()` | Unloads the library. It is `unsafe`: an address taken from it must not be used afterwards. |

## Calling an address

`@indirect` on an `ext "C" fn` declares a function by its signature alone. The first parameter is a `ptr`, the address to call; C receives the other parameters. It takes no `@link` or `@symbol`, and every call is `unsafe`: nothing checks that the address has this signature.

## Notes

- The library stays loaded until `close`, also after the `handle` goes out of scope.
- The file name differs between systems (`libfoo.so`, `libfoo.dylib`, `foo.dll`), so choose it with `meta if target.os == ...`.
- [`--lib-path`](../../../reference/declarations/foreign-functions.md#finding-your-own-libraries) directories are searched on Linux and macOS.
- On Linux this needs glibc 2.34 or later.
- The error is the loader's own message on Linux and macOS, and an error number on Windows.
- The interpreter cannot call foreign code.
