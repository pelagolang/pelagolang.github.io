---
title: pelbind
description: "Writes Pelago bindings, and safe wrappers, for a C library from its headers."
---

`pelbind` reads C headers and writes the [`ext "C"`](../reference/declarations/foreign-functions.md) declarations for them: functions, structs, enums, constants, global variables, `static inline` functions and function-like macros. It has its own preprocessor and C parser, so no C compiler is needed.

```text
pelbind sqlite3.h --link sqlite3 -o sqlite.pel
```

```text
pelbind <header>... [-o <file.pel>]
    --link <lib>        the library for `@link`
    --allow <prefix>    also take names with this prefix from any header
    -I <dir>  -D <name[=value]>  -U <name>
    --target <linux|windows|macos>  --arch <x86_64|aarch64>  --sysroot <dir>
    --config <file>     hints (default: pelbind.yaml beside the output)
    --wrappers <file>   write safe wrappers (needs -o)
    --check             fail if the file given with -o is out of date; write nothing
    --preprocess-only   print the preprocessed tokens
    --layouts           print every struct's size and offsets
```

Only what the named headers declare is written, with the types it needs. What cannot be bound is listed at the end of the file under `Left out:`, with the reason. Nothing is translated approximately.

## Several targets

Repeat `--target` to get one file for several systems. `--arch` and `--sysroot` belong to the `--target` before them. What the targets share is written once, and the rest goes under `meta if`.

```text
pelbind lib.h --target linux --target windows --sysroot /usr/x86_64-w64-mingw32 -o lib.pel
```

A target other than the one you are on needs its headers, through `--sysroot`.

## pelbind.yaml

Every key is optional. An unknown key, or a hint that matches nothing, is an error. Command-line options add to the file.

```yaml
headers:
  - sqlite3.h
link:
  - sqlite3
allow:
  - sqlite3_
  - SQLITE_
types:
  VERSION_OF: "(int32, int32) -> int32"
wrappers:
  sqlite3_close:
    destroys: sqlite3
  sqlite3_open:
    out: ppDb
    error: "!= SQLITE_OK"
  sqlite3_errmsg:
    returns: library_string
rename:
  sqlite3_open: open
```

`types` gives a function-like macro the types its text does not say.

## Safe wrappers

`--wrappers safe.pel` writes a second module that calls the bindings, so that your code needs no `unsafe`. Only functions named under `wrappers` are wrapped. A `const char *` parameter becomes `str`. Every other pointer must be explained by a hint, or the run fails.

| Hint | On the wrapper |
| --- | --- |
| `destroys: T` | The function destroys a `T`. `T` becomes a struct that owns the handle and destroys it when it goes away. |
| `out: name` | The parameter is a result: a number, or a new handle. |
| `error: "!= NAME"` | The status that means failure. The wrapper gives a `result`. |
| `returns: library_string` | The returned text is copied; C keeps its own. |
| `returns: owned_string` with `free: f` | The text is copied and then freed with `f`. |
| `slice: [pointer, length]` | One list or slice. |
| `filled: [buffer, length]` | A list C writes into; the wrapper gives how much was written. |
| `null: [names]` | These pointers are passed as `NULL`. |

Write the lists as indented blocks. Give a function with no hint as `name: {}`. A wrapper copies what it takes from C, or owns it; it keeps no view of C's memory.

## With islet

A package can regenerate its bindings with [`islet regen`](islet.md), which records the hashes in `islet.lock`:

```yaml
generate:
  bindings:
    tool: pelbind
    args:
      - include/lib.h
      - -o
      - bindings.pel
    inputs:
      - include/lib.h
      - pelbind.yaml
    outputs:
      - bindings.pel
```
