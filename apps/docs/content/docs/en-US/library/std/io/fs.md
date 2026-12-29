---
title: std.fs
description: Read and write files by path.
---

```text
import std.fs
```

Paths are UTF-8 text, passed to the operating system unchanged. No function stops the program: each reports a failure as an `io_error` value, which has a `kind` (for example `notFound`, `denied`, `alreadyExists` or `isDirectory`; the full list is in [Error types](../../core/options/errors.md#io_error-and-io_kind)), a `code` and a `message`. Use `?` to pass it on, or `switch` to handle it.

| Function | Result | Notes |
| --- | --- | --- |
| `fs.readText(path)` | `string ! io_error` | The whole file. Text that is not valid UTF-8 is an error. |
| `fs.readBytes(path)` | `[byte] ! io_error` | The whole file as raw bytes. |
| `fs.writeText(path, text)` | `void ! io_error` | Create or replace the file. |
| `fs.appendText(path, text)` | `void ! io_error` | Add to the end, creating the file if needed. |
| `fs.copyFile(from, to)` | `int ! io_error` | Copy the content, creating or replacing `to`, and give the byte count. Permissions are not copied; copying a file onto itself is an `invalid` error. |
| `fs.open(path)` | `io.file ! io_error` | Open an existing file for reading. |
| `fs.create(path)` | `io.file ! io_error` | Create or replace a file for writing. |
| `fs.append(path)` | `io.file ! io_error` | Open for writing at the end. |
| `fs.openWith(path, options)` | `io.file ! io_error` | Open the way the [options](#open-with-options) say. |

An open `io.file` reads and writes in pieces. It is closed when it goes out of scope.

| Method | Result | Notes |
| --- | --- | --- |
| `readLine!()` | `string? ! io_error` | The next line; `none` at the end of the file. |
| `readAll!()` | `string ! io_error` | The rest of the file. |
| `readBytes!()` | `[byte] ! io_error` | The rest of the file as bytes. |
| `writeText!(text)` | `void ! io_error` | Write text. |

```pelago frag
import std.fs

fn main() -> void ! io_error {
    fs.writeText("notes.txt", "one\ntwo\n")?
    var f = fs.open("notes.txt")?
    var more = true
    while more {
        switch f.readLine!()? {
            case some(line): print(line)
            case none: more = false
        }
    }
}
```

A missing file is an ordinary value:

```pelago
import std.fs

fn main() {
    switch fs.readText("this-file-does-not-exist.txt") {
        case ok(text): print(text)
        case err(e): print("failed: #(e.kind)")
    }
}
```

```text
failed: notFound
```

## Open with options

`fs.options()` starts with nothing allowed; each method gives a new value, so they chain.

| Method | Meaning |
| --- | --- |
| `read(on)` | Allow reading. |
| `write(on)` | Allow writing at the position, without emptying the file. |
| `append(on)` | Every write goes to the end. Implies writing. |
| `create(on)` | Create the file when it is missing (needs `write` or `append`). |
| `truncate(on)` | Empty the file on opening (needs `write`, not `append`). |
| `createNew(on)` | Create the file, and fail with `alreadyExists` when it is there (needs `write` or `append`). |

Combinations that make no sense (nothing allowed, `truncate` without `write`, `create` without `write` or `append`) are an `invalid` error. The usual calls are shorthand: `fs.open` is `read`, `fs.create` is `write`, `create` and `truncate`, `fs.append` is `append` and `create`.

```pelago
import std.fs
import std.io

fn main() -> void ! io_error {
    fs.writeText("open-with-demo.txt", "0123456789")?
    var f = fs.openWith("open-with-demo.txt", fs.options().read(true).write(true))?
    io.writeText(f!, "AB")?
    f.seek!(io.seek_from.start(0))?
    print(io.readText(f!)?)
}
```

```text
AB23456789
```

## Files and folders

| Function | Result | Notes |
| --- | --- | --- |
| `fs.exists(path)` | `bool` | Whether the path exists. It never fails. |
| `fs.metadata(path)` | `fs.file_info ! io_error` | A `size` in bytes and a `kind`: `fs.file_kind.file`, `dir` or `other`. A link is followed, so `kind` is never `symlink` here. |
| `fs.createDir(path)` | `void ! io_error` | Make one folder. |
| `fs.createDirs(path)` | `void ! io_error` | Make a folder and any missing parents. A folder that is already there, even one another process makes at the same moment, is not an error. |
| `fs.removeFile(path)` | `void ! io_error` | Delete a file. |
| `fs.removeDir(path)` | `void ! io_error` | Delete an empty folder. |
| `fs.rename(from, to)` | `void ! io_error` | Move or rename. |
| `fs.writeAtomic(path, text)` | `void ! io_error` | Replace a file whole: the text goes to a temporary file in the same folder, then one `rename` swaps it in, so a reader sees the old or the new content, never half. A failure leaves the target untouched and removes the temporary file. Permissions are not kept. The new file is flushed to the storage device (`fsync`) before the swap, so a power cut leaves the old or the new content (`FlushFileBuffers` on Windows). |
| `fs.absolute(p)` | `string ! io_error` | A relative path read against the current directory, then cleaned with `path.normalise` (text only, links are not followed). |
| `fs.symlink(target, link)` | `void ! io_error` | Make `link` a symbolic link whose text is `target`, stored as written (a relative target is read from the link's folder) and not required to exist. On Windows a link to a folder is a different kind of link, so the target is looked at (a relative one from the link's folder); Windows needs developer mode or the privilege to make links, otherwise it is a `denied` error. A target written with `/` is stored with `\` there. |
| `fs.readLink(path)` | `string ! io_error` | The text of a symbolic link, as it was made. A path that is not a link is an `invalid` error. On Windows only symbolic links are read (a junction is not one). |
| `fs.canonicalize(p)` | `string ! io_error` | The real path: absolute, `.` and `..` resolved, every link replaced by what it points to. The path must exist. More than 40 links on the way (a loop) is an `other` error with code 40. Drive letters are kept on Windows. |
| `fs.readDir(path)` | `[string] ! io_error` | The names in a folder, sorted. |
| `fs.symlinkKind(path)` | `fs.file_kind ! io_error` | What the path itself is: `file`, `dir`, `other` or `symlink`. A link is not followed. |
| `fs.walk(dir)` | `[fs.walk_entry] ! io_error` | Everything below a folder, depth first, each folder's names sorted and a folder before its contents. An entry has `path`, `name` and `kind`. Links are listed, never followed. |
| `fs.removeAll(path)` | `void ! io_error` | Delete a file, or a folder with everything in it. A link is deleted, not what it points to. It stops at the first failure. It walks the tree through open folders, so another program that swaps a folder for a link while it runs cannot lead it outside the tree. |
| `fs.tempDir(prefix)` | `fs.temp_dir ! io_error` | A new folder in `env.tempDir()`. It is deleted, with its contents, when the value goes away. |
| `fs.tempFile(prefix, suffix)` | `fs.temp_file ! io_error` | A new empty file in `env.tempDir()`, deleted when the value goes away. |

## Times, permissions, links and locks

| Function | Result | Notes |
| --- | --- | --- |
| `fs.times(path)` | `fs.file_times ! io_error` | When it was `modified` and `accessed` (a `time.moment` each), and `created` (`time.moment?`, `none` where the system does not say). |
| `fs.permissionsOf(path)` | `fs.permissions ! io_error` | `mode`, the permission bits of Linux and macOS (420 is `rw-r--r--`; 0 on Windows), and `readOnly`. |
| `fs.setMode(path, mode)` | `void ! io_error` | Set the bits, 0 to 4095. Windows has only the read-only mark, set when the owner's write bit (128) is off. |
| `fs.setReadOnly(path, on)` | `void ! io_error` | Refuse writing, or let the owner write again. |
| `fs.hardLink(target, link)` | `void ! io_error` | A second name for the same file, on the same file system. |
| `fs.lock(f, exclusive)` | `void ! io_error` | Lock an open file, waiting while another holds it: exclusive for one holder, else shared. |
| `fs.tryLock(f, exclusive)` | `bool ! io_error` | The same without waiting: `false` when it is held. |
| `fs.unlock(f)` | `void ! io_error` | Give the lock back. Closing the file does too. |

On Linux and macOS a lock is advisory: it stops only programs that ask for it. Waiting for a lock stops the thread.

```pelago
import std.fs
import std.path

fn main() -> void ! io_error {
    const d = fs.tempDir("docs")?
    const a = path.join(d.path, "a")
    fs.writeText(a, "one")?
    fs.hardLink(a, path.join(d.path, "b"))?
    fs.writeText(a, "two")?
    print(fs.readText(path.join(d.path, "b"))?)
    fs.setReadOnly(a, true)?
    const now = fs.permissionsOf(a)?
    print(now.readOnly)
    fs.setReadOnly(a, false)?
    const first = fs.open(a)?
    const second = fs.open(a)?
    print(fs.tryLock(first, true)?)
    print(fs.tryLock(second, true)?)
}
```

```text
two
true
true
false
```

On a temporary file or folder, `.path` is where it is and `.keep!()` leaves it on disk and returns the path.

```pelago
import std.fs
import std.path

fn main() -> void ! io_error {
    var d = fs.tempDir("docs")?
    fs.createDirs(path.join(d.path, "notes"))?
    fs.writeText(path.join(d.path, "notes/a.txt"), "hello")?
    for e of fs.walk(d.path)? {
        print(e.name, e.kind is fs.file_kind.dir)
    }
}
```

```text
notes true
a.txt false
```

The path and folder calls, `readDir` included, work in the interpreter and on Linux (x86-64 and AArch64), Windows (x86-64 and ARM64) and macOS (AArch64). The macOS and Windows ARM64 paths are tested only by the project's CI jobs for those systems.

```pelago
import std.fs

fn main() -> void ! io_error {
    fs.createDirs("tmp-docs-demo/a/b")?
    fs.writeText("tmp-docs-demo/a/one.txt", "hello")?
    fs.writeText("tmp-docs-demo/a/two.txt", "hi")?
    const here = fs.exists("tmp-docs-demo/a/one.txt")
    const gone = fs.exists("tmp-docs-demo/nope")
    print("#(here) #(gone)")
    const info = fs.metadata("tmp-docs-demo/a/one.txt")?
    print("#(info.size) #(info.kind == fs.file_kind.file)")
    fs.rename("tmp-docs-demo/a/two.txt", "tmp-docs-demo/a/three.txt")?
    for name in fs.readDir("tmp-docs-demo/a")? {
        print(name)
    }
    fs.removeFile("tmp-docs-demo/a/one.txt")?
    fs.removeFile("tmp-docs-demo/a/three.txt")?
    fs.removeDir("tmp-docs-demo/a/b")?
    fs.removeDir("tmp-docs-demo/a")?
    fs.removeDir("tmp-docs-demo")?
}
```

```text
true false
5 true
b
one.txt
three.txt
```

Standard input has the same shape in [std.io](./io.md): `io.readLine()`, `io.readAll()` and `io.readBytes()` never stop the program on a read error, and `io.tryReadLine()` and `io.tryReadAll()` return the `io_error` instead.
