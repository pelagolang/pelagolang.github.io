---
title: Embedding files
description: "meta embedText, embedBytes and embedDir: put a file or a whole folder into the program at build time, with the rules for paths, sizes and returned windows."
---

`meta` can put a file into your program while it is compiled. The program then carries the data with it and needs no file at run time.

| Call | Gives | Use it for |
| --- | --- | --- |
| `meta embedText("path")` | `str` | Text such as a template or a query. The file must be UTF-8. |
| `meta embedBytes("path")` | `[byte..]`, a window | Images, fonts and other binary data. |
| `meta embedDir("path")` | `assets` | A whole folder, looked up by name. |

```pelago nocheck
const greeting: str = meta embedText("greeting.txt")
const logo: [byte..] = meta embedBytes("assets/logo.png")
const site: assets = meta embedDir("site")

fn main() {
    print(greeting)
    print(logo.len())
    switch site.text("index.html") {
        case some(page): print(page)
        case none: print("no page")
    }
}
```

The data is part of the program, so reading it costs no allocation and no copy.

## Paths

- A path is relative to the source file that names it, and is written with `/` on every system.
- It must stay inside the package: the folder with `pelago.yaml` or `islet.yaml`. A dependency is held to its own folder.
- The case of each name must match the file system, so a build that works on Windows also works on Linux.

To embed a file from outside your own package, pass `--allow-embed-outside` to the command. It has no effect on dependencies, and no setting in a package can turn it on.

```sh
pelago build --allow-embed-outside -o app .
```

## Folders

`embedDir` takes every file below the folder. Files and folders whose names start with `.` are left out. Names are relative to the folder, use `/`, and are sorted.

| Method | Gives |
| --- | --- |
| `len()` | The number of files. |
| `path(i)` | The name of file `i`. |
| `bytesAt(i)` | The content of file `i`. |
| `bytes(name)` | The content of a file, or `none`. |
| `text(name)` | The content as `str`, or `none` if there is no such file or it is not UTF-8. |

A `.pel` file inside the package is still compiled as a module, also when its folder is embedded. To carry Pelago source as plain data, keep it in a folder whose name starts with `.` and embed that folder.

## Returning embedded bytes

A function declared to return `[byte..]` may only return data that lives as long as the program: an embed, a `const` that holds one, a slice of one, or a call to another function declared this way.

```pelago nocheck
const logo: [byte..] = meta embedBytes("logo.png")

fn header() -> [byte..] = logo[0..8]
```

## Limits

One file may be up to 256 MiB and all embedded data up to 1 GiB. A broken rule is reported as [E0344](../../reference/errors/E0344.md).

## Related

- [meta](./meta.md), [Compile-time code](./index.md)
