---
title: arena
description: "arena: allocate by bumping a pointer and free everything at once. new, get, set!, reset!, mark! and release!."
---

An `arena` is a block of memory that values are placed into one after another. Allocating moves a pointer, and `reset!` frees every value at once. A value is named by a handle, `aref<T>`, which is a plain 8-byte value: it can be copied, stored in other values and used to build trees.

```pelago
struct node {
    value: int
    next: aref<node>
}

fn main() {
    var a = arena()
    const first = a.new!(node { value: 1, next: a.noRef() })
    const second = a.new!(node { value: 2, next: first })
    print(a.get(a.get(second).next).value)
}
```

```text
1
```

A handle used after its value was freed stops the program.

## Methods

| Method | Returns | What it does |
| --- | --- | --- |
| `new!(value)` | `aref<T>` | Moves the value into the arena. `alloc!` is the same method. |
| `get(r)` | `T` | A copy of the value `r` names. |
| `set!(r, value)` | | Releases the old value and puts a new one in. |
| `reset!()` | | Frees every value. All handles become stale. |
| `mark!()` | `arenamark` | Remembers how full the arena is. |
| `release!(m)` | | Frees everything made since the mark `m`. |
| `used()` | `int` | Bytes handed out since the last reset. |
| `noRef()` | `aref<T>` | A handle that names nothing. |
| `isNone(r)` | `bool` | Whether `r` names nothing. |

## Values with cleanup

A string, a list or a type with `deinit` can go in an arena. It is released by `set!`, `reset!`, `release!` and when the arena itself goes away, newest first. Such a value costs 16 bytes more; an arena of plain values pays nothing.

```pelago
struct file_name {
    name: string
    deinit { print("closing #(self.name)") }
}

fn main() {
    var a = arena()
    a.new!(file_name { name: "one" })
    a.new!(file_name { name: "two" })
    a.reset!()
}
```

```text
closing two
closing one
```

Two things are compile errors:

- `get` of a type that holds a `deinit`, an object, a function value or an `any` value. The copy would be released a second time. Such a value can be stored, but not read back.
- Placing a `linear` value in an arena. A reset would forget it.

A `deinit` run by an arena cannot allocate in that arena, reset it or release it.

## Marks

`mark!` and `release!` free only what was made after a point. Older values and their handles stay good.

```pelago
fn main() {
    var a = arena()
    const kept = a.new!("kept")
    const m = a.mark!()
    for i in 0..3 {
        const line = a.new!("line #i")
        print(a.get(line))
        a.release!(m)
    }
    print(a.get(kept))
}
```

```text
line 0
line 1
line 2
kept
```

A mark can be released to more than once. Releasing to an earlier mark removes the later ones, and `reset!` removes them all.

In a program that calls `release!`, reading a value made before an earlier release is a little slower than reading a new one. A program that never calls it pays nothing.

## fixedarena

A `fixedarena(bytes)` has its size set when it is made and never grows, so putting a value in it allocates nothing. Code that promises [`@noalloc`](../../../guide/attributes/promises.md) can use one made outside it. A value that does not fit stops the program.

It takes plain values only: no `string`, list, object or type with a `deinit`, so `reset!` has nothing to drop. It has `new`, `alloc`, `get`, `set!`, `reset!`, `used` and `capacity`.

```pelago
struct point { x: int, y: int }

fn main() {
    var a = fixedarena(64)
    const p = a.new!(point { x: 1, y: 2 })
    print("#(a.get(p).y) #(a.used()) #(a.capacity())")
}
```

```text
2 16 64
```
