---
title: Views and lending
description: "What a str, a window, an iterator, a closure or a scope task points into, how long it may be used, and what the compiler reports."
---

A few values do not own what they use: a `str` view, a [window](../../library/core/collections/slice.md), a strand of a braid, an iterator, a closure that did not take its captures, and a task of a `scope`. There is no lifetime syntax. The compiler follows what each of them points into, wherever it is kept, and stops you before that memory is changed or freed.

## A view follows its text

A `const` that holds a `str` keeps the text it was given. If the text it points into is reassigned, changed or moved while the `const` is still used later, it gets its own copy when it is made.

```pelago
fn main() {
    var name = "Ada" + " Lovelace"
    const first = name[0..3]
    name = "Grace"
    print(first, name)
}
```

```text
Ada Grace
```

The copy takes heap memory, so a `@noalloc` function reports it. Other views are not copied: a `var`, a list, a window or an iterator cannot be used once what it points into has changed.

```pelago error
fn main() {
    var name = "Ada" + " Lovelace"
    var first = name[0..3]
    name = "Grace"
    print(first)
}
```

```text
main:5:11: error: `first` points into `name`, which was changed or moved on line 4; use `first` before that, or keep a copy of your own (`to string` for text, `.toList()` for a strand)
```

Use the view before the change, or keep a `string` of your own with `name[0..3] to string`.

## A call that changes its source

A `str` argument may point into something the same call changes or gives away. It gets a copy for the length of the call, as long as the function has nowhere to keep it.

```pelago
fn replace(old: str, inout s: string) {
    s = "Grace"
    print(old, s)
}

fn main() {
    var name = "Ada" + " Lovelace"
    replace(name, name!)
}
```

```text
Ada Lovelace Grace
```

## A view that outlives its block

A `string`, or a list of plain values, is kept as long as a variable outside its block still holds a view of it. Nothing is copied. Inside a loop this does not apply, since each pass would need its own.

```pelago
fn main() {
    var head: str = ""
    {
        var name = "Ada" + " Lovelace"
        head = name[0..3]
    }
    print(head)
}
```

```text
Ada
```

## Whatever holds a view

A list, a tuple or a struct that holds a view points where the view does. A view returned by a call may point into any argument that was not given with `sink`.

```pelago error
fn head(s: str) -> str = s[0..1]

fn main() {
    var name = "Ada" + " Lovelace"
    var seen: [str] = []
    seen.push!(head(name))
    name.clear!()
    print(seen)
}
```

```text
main:8:11: error: `seen` points into `name`, which was changed or moved on line 7; use `seen` before that, or keep a copy of your own (`to string` for text, `.toList()` for a strand)
```

For the same reason a view cannot be returned, and apart from the case above cannot be stored further out than what it points into, and cannot be kept when it points into a temporary value. An iterator follows the same rule: what a generator was made from must not change while a loop goes over it.

## Scope tasks

What a task of a `scope` did not take stays lent to it until the scope ends. It cannot be changed there, and if the task captured it with `inout` it cannot be read either. Locks, atomics and channels are made to be shared and are exempt.

```pelago error
fn main() {
    var xs = [1, 2, 3]
    scope s {
        s.spawn(() ~> print(xs))
        xs.push!(4)
    }
}
```

```text
main:5:9: error: `xs` is still used by a task of this `scope`; wait for the scope to end, or give the task its own copy (`[sink xs]`)
```

## Closures that are kept

A `sink` parameter may keep what it is given, so a closure that points at local variables cannot be passed to one. Capture them with `[sink x]`.

```pelago error
fn main() {
    const xs = [1, 2, 3]
    const show = () ~> print(xs)
    const t = spawn(show)
    t.join!!()
}
```

```text
main:4:21: error: this closure may point at variables that are gone before the call is done with it; capture them with `[sink x]`, or take it as a `sink` parameter
```

## Related

- [Moves](./moves.md), [sink](./sink.md), [str](../../library/core/text/str.md), [Tasks](../concurrency/tasks.md)
