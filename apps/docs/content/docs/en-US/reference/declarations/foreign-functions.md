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

```text
@link("m")
ext "C" fn cos(x: float64) -> float64

@symbol("strlen")
ext "C" fn cStrLen(s: ptr) -> int

fn cosine(x: float64) -> float64 = unsafe { cos(x) }
```

Plain `ext fn` (no string) is something else: a function the compiler itself provides. Only the library uses it.

To go the other way, and call Pelago from C or Python, see [Exported functions](./exported-functions.md).

**Status:** calls build and run natively on Linux, Windows and macOS (x86-64 and AArch64 where the system has them). The interpreter (`--interp`) cannot call foreign code and says so.

## Libraries and names

- `@link("m")` names the library. A bare name becomes the system's file name: `libm.so.6` on Linux for `m`, `lib<name>.so` for others, `lib<name>.dylib` on macOS, `<name>.dll` on Windows. A name with a `.` or `/` is used as written. With no `@link` the function comes from the system's C library.
- A library of your own (`@link("foo")`) is found in the directories given with `--lib-path=<dir>`, and beside the built program. See [finding your own libraries](#finding-your-own-libraries).
- `@symbol("name")` is the name the library exports, when it is not the Pelago name.
- A function that needs different libraries on different systems is declared inside `meta if target.os == ...`, with its own `@link` in each branch.

For a library that may be missing, load it while the program runs with [`std.ffi.library`](../../library/std/system/ffi-library.md) and call it through an `@indirect` function.

## Finding your own libraries

```text
pelago run --lib-path=vendor main.pel
pelago build --lib-path=vendor -o app main.pel
```

`--lib-path=<dir>` adds a directory to search, and may be given more than once. A built program that names a library which is not the system's also looks in its own directory, so you can ship the two together.

- On Linux and macOS the directories are written into the program, before the system's own places.
- On Windows a program keeps no search path. `run` adds the directories for the program it starts; a built program looks beside itself and on `PATH`.

## Linking C objects and static libraries

A `@link` name that ends in `.o`, `.obj`, `.a` or `.lib` is a file that the compiler links into the program. There is no separate linker and no extra step.

```pelago frag
@link("shim.o")
ext "C" fn twice(n: int32) -> int32
```

The file is looked for in the `--lib-path` directories, then beside the program's source. A bare name such as `@link("json")` is linked statically when a `--lib-path` directory holds `libjson.a` (or `json.lib` on Windows) and no shared library of that name.

C that needs no C library gives a program that loads none. Calls into the C library are bound to the system's, and `memcpy`, `memset`, `memmove` and `memcmp` are built in. On Windows the `printf` and `scanf` families are not available to linked C.

Not yet supported, each reported by name: thread-local storage, constructors, C++, link-time-optimisation objects, and MSVC libraries that need the MSVC runtime.

## Types

Only types C understands may appear in the signature: the sized integers up to 128 bits (`int8` to `int128`, `uint8` to `uint128`, `int`), `float32`, `float64`, `float128`, `bool`, `char`, `ptr`, a `@c struct` (below), a [C function pointer](#c-function-pointers), and no result (or `never`, for a function such as `exit`). Strings, lists, closures, `option`, `result`, windows, `float16`, `int256` and `float256` are refused. `sink` does not apply to a foreign parameter.

A C variadic function ends its parameters with a bare `...`. The extra arguments get C's default promotions (`float` becomes `double`, narrow integers become `int`):

```text
ext "C" fn printf(fmt: ptr, ...) -> int32
```

Narrow integers and `bool` cross the boundary as 32-bit values extended by the caller (sign-extended for a signed type, zero-extended for an unsigned one), and a narrow result is cut back to its declared width, so a `uint8` result is a `uint8` whatever the callee left in the upper bits.

## Structs

A struct marked `@c` is laid out as C lays it out: fields in the order written, each at its natural alignment, with the padding C adds. Its fields are numbers, `bool`, `char`, `ptr`, C function pointers, other `@c struct`s and fixed arrays (`[T; N]`) of these. It has no type parameters and no `deinit`.

It can be a parameter or a result, by value, and the compiler follows the platform's C rules for how the fields travel. An `inout` parameter is C's pointer to the struct.

```text
@c struct div_t {
    quot: int32
    rem: int32
}

ext "C" fn div(a: int32, b: int32) -> div_t

fn main() {
    const d = unsafe { div(17, 5) }
    print(d.quot, d.rem)   /// 3 2
}
```

`std.ffi` has `sizeOf<T>()`, `alignOf<T>()` and `offsetOf<T>("field")`, which is where a field starts, as C's `offsetof` says. The name is a plain text literal, `T` is a struct written out, and a bit field has no offset. All three are known while compiling. `read<T>` reads a whole struct that C keeps behind a pointer. A C variadic function takes no struct by value.

### Packed and aligned structs

`@packed` on a `@c struct` leaves out the padding, so each field starts where the one before it ends. `@align(n)`, where `n` is 1, 2, 4, 8 or 16, raises the alignment of the whole struct to at least `n` and rounds its size up to match. The two can be combined, as for a C struct declared both `packed` and `aligned`. `@align(n)` on a field of a struct or an `obj` raises the alignment of that field, as C's `aligned` does on a member. A field passed to C by `inout` is copied first, and the copy has the field's alignment. A `@c struct` with a field aligned to 16 behaves like an `@align(16)` struct. On Windows a bit field takes no alignment of its own, as with Microsoft's compiler. The compiler refuses any other number in `@align(n)`, on a field as on a struct, and refuses `@packed` on a single field: it goes on a `@c struct`, where it packs every field.

```pelago
import std.ffi

@c @packed struct head {
    tag: uint8
    len: uint32
}

@c @align(16) struct block {
    n: int32
}

fn main() {
    print(ffi.sizeOf<head>(), ffi.alignOf<head>())     /// 5 1
    print(ffi.sizeOf<block>(), ffi.alignOf<block>())   /// 16 16
    print(ffi.offsetOf<head>("len"))                   /// 1
}
```

### Unions

A `@union` struct gives every field the same bytes. Its size is that of the largest field, rounded up to the largest alignment. A literal names exactly one field, and the rest of the bytes are zero. A union has no `init` and no field defaults.

```pelago
@c @union struct word {
    bits: uint64
    real: float64
}

fn main() {
    var w = word { real: 1.0 }
    print(w.bits)   /// 4607182418800017408
    w.bits = 0
    print(w.real)   /// 0
}
```

No field of a union may be or hold a `bool` or a `char`, because some bytes are not a valid value of those types. Every other field is valid whatever was written, so reading one needs no `unsafe`.

### Bit fields

`name: type : width` is one of C's bit fields. It takes `width` bits, is laid out as the target's C compiler lays it out, and reads and writes like any other field:

```pelago
@c struct header {
    version: uint32 : 4 = 4
    length: uint32 : 12
    id: uint32 : 16
}

fn main() {
    var h = header { length: 1500, id: 7 }
    h.length += 4
    print(h.version, h.length, h.id)   /// 4 1504 7
}
```

- The type is a sized integer or `bool`, and the width is at least 1 and at most the size of the type (1 for `bool`).
- `_: uint32 : 3` is padding with no name. `_: uint32 : 0` moves what follows to the next `uint32` boundary.
- A value that does not fit stops the program, like any other overflow. A signed field of 5 bits holds -16 to 15.
- A bit field has no address, so it cannot be passed by `inout`. Copy it to a variable and assign it back.
- A struct with bit fields crosses to C like any other struct.

GCC and Clang on one side and Microsoft's compiler on the other place bit fields differently when neighbouring fields have types of different sizes. Pelago follows the one for the system you build for, so the same declaration can have another size on Windows.

### By value

A `@packed`, `@align` or `@union` struct, one with bit fields, or a struct that holds any of these, is passed to C and returned from it by value like any other, by the rules of the target. An `inout` parameter still gives C its address:

```pelago frag
@c @packed struct head {
    tag: uint8
    len: uint32
}

ext "C" fn packed_value(h: head) -> head
ext "C" fn packed_step(inout p: head)
```

A function that Pelago [exports](exported-functions.md) takes and gives these by address only.

## Global variables

`ext "C" var name: T` declares a variable that a C library keeps. The program reads and writes C's own storage, not a copy. `@link` and `@symbol` work as they do on a function.

```pelago frag
ext "C" var optind: int32

fn firstArgument() -> int32 = unsafe { optind }
```

- The type is one that C understands, including a `@c struct`, a fixed array and a C function pointer. There is no initial value.
- Reading or writing it needs `unsafe`, because C may change it at any time and nothing stops two threads from doing so at once.
- A variable that C declares `const` is declared with `var` too. Writing to it is a fault.
- A variable that C keeps per thread (`__thread` or `_Thread_local`) is declared with `@threadLocal`, and each use reaches the calling thread's copy. It must be in a shared library on Linux or macOS: a Windows DLL cannot export one. `errno` is not such a variable to C programs either; use [`std.ffi`](../../library/std/system/ffi.md).

```pelago
@link("counters")
@threadLocal
ext "C" var requests: int32
```

## 128-bit numbers, vectors and `long double`

`int128` and `uint128` are C's `__int128` and `unsigned __int128`. `float128` is `__float128` on x86-64 Linux, and the `long double` of ARM64 Linux; C has no such type on macOS and Windows.

A struct marked `@vector` crosses the boundary as one C vector, such as `__m128` or `float32x4_t`. Its fields are 8 or 16 bytes of one number type (`float32`, `float64` or a sized integer). Pelago adds no vector arithmetic to it. On Windows an 8-byte vector is `__m64`; a library built with Clang's own 8-byte float vectors passes them differently and is not covered.

```text
@vector struct f4 { v: [float32; 4] }

ext "C" fn add4(a: f4, b: f4) -> f4
```

C's `long double` is `ffi.clongdouble` from [`std.ffi`](../../library/std/system/ffi.md), with `ffi.toLongDouble` and `ffi.fromLongDouble` to convert from and to `float128`. It is a `double` on Windows and ARM64 macOS, binary128 on ARM64 Linux, and the 80-bit x87 format on x86-64 Linux and macOS, where converting from `float128` rounds.

A library built with MinGW's GCC uses the 80-bit format on x86-64 Windows too, while MSVC and Clang for MSVC use `double`. Pelago cannot tell which compiler built a library, so for a MinGW one you write `ffi.mingwlongdouble`, with `ffi.toMingwLongDouble` and `ffi.fromMingwLongDouble`. An exported function that takes or returns it appears as `long double` in the C header, which then refuses to compile where `long double` is not 80 bits.

```text
ext "C" fn third(x: ffi.mingwlongdouble) -> ffi.mingwlongdouble
```

These three cannot be fields of a `@c struct`.

C's `_Complex float` and `_Complex double` travel like a struct of two numbers, so declare a `@c struct` with `re` and `im` fields. A callback that C gives a `va_list` can take it as a `ptr` and hand it to a function such as `vsnprintf`; use it only once.

## Callbacks

A foreign parameter may have a function type. The argument for it is the name of a top-level function, and C calls that function:

```text
import std.ffi

ext "C" fn qsort(base: ptr, n: int, size: int, compare: fn(ptr, ptr) -> int32)

fn ascending(a: ptr, b: ptr) -> int32 {
    const x = unsafe { ffi.read<int32>(a, 0) }
    const y = unsafe { ffi.read<int32>(b, 0) }
    if x < y { -1 } else if x > y { 1 } else { 0 }
}

fn main() {
    const xs = unsafe { rtAlloc(16) }
    var i = 0
    for v in [3, 1, 4, 2] {
        unsafe { ffi.write<int32>(xs, i * 4, v to int32) }
        i += 1
    }
    unsafe { qsort(xs, 4, 4, ascending) }
    print(unsafe { ffi.read<int32>(xs, 0) })   /// 1
}
```

- The function type takes any number of numbers, `bool`s, `char`s, `ptr`s or `@c struct`s by value and gives one of these or nothing.
- The argument is a plain function: not a closure, a method, a generic or an `async fn`. To carry data into a callback, pass it through the `ptr` argument that C libraries provide for this.
- A callback may run on the thread that made the foreign call or on a thread that C created, such as a pool or an audio thread. On a thread that C created it must not `spawn`, `await` or use channels; the compiler does not check this yet. Guard data that several threads share, as you would in C.

## C function pointers

The type `ext "C" fn(parameters) -> result` is a pointer to a function that follows C's calling convention. It is one address wide, and can be a `@c struct` field, a parameter, a result or a variable. It takes and gives numbers, `bool`s, `char`s, `ptr`s, `@c struct`s and other C function pointers.

```text
@c struct ops {
    add: ext "C" fn(int32, int32) -> int32
}

fn add(a: int32, b: int32) -> int32 = a + b

fn main() {
    const t = ops { add: add }
    print(unsafe { t.add(2, 3) })   /// 5

    const f: ext "C" fn(int32, int32) -> int32 = add
    const p = f to ptr
    const back = unsafe { p to ext "C" fn(int32, int32) -> int32 }
    print(unsafe { back(1, 1) })   /// 2
}
```

- A value of this type is the name of a top-level function (not a closure), or a pointer that C gave you.
- Calling one needs `unsafe`, and so does making one from a `ptr`. Turning one into a `ptr` does not.
- Check a pointer that may be C's `NULL` with [`ffi.isNull`](../../library/std/system/ffi.md) before you call it.

## Out-parameters with `inout`

A C function that writes through a pointer takes an `inout` parameter. The compiler copies the value to a fresh slot, gives C its address and copies the value back after the call, so there is no raw pointer in your code:

```text
@link("m")
ext "C" fn frexp(x: float64, e!: int32) -> float64

fn main() {
    var e: int32 = 0
    const m = unsafe { frexp(8.0, e!) }
    print(m, e)   /// 0.5 4
}
```

C must not keep the pointer after the call returns. For C strings, the C type names (`cint`, `clong`, ...), reading memory by address and `errno`, see [`std.ffi`](../../library/std/system/ffi.md).

## Unsafe

The compiler cannot see inside a foreign library, so every call must be inside an `unsafe { ... }` block or an `unsafe fn`. Overflow checks, bounds checks and the rest of Pelago's rules are unchanged; the block is where you promise the foreign code does what its signature says. Write one safe function around each foreign one and keep the `unsafe` there.
