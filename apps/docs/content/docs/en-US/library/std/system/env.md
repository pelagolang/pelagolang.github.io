---
title: std.env
description: "Environment variables, the current directory, and the standard home, temporary, config and cache directories."
---

```text
import std.env
```

`std.env` is what the program inherits from whoever started it: the environment variables, the directory it runs in, and where the system keeps a user's files. The variables are a snapshot taken at start-up; `env.set` and `env.remove` change the program's own view of them (nothing outside the program changes).

## Variables

| Function | Result | Notes |
| --- | --- | --- |
| `env.get(name)` | `string?` | The value, or `none` when the variable is not set. A variable set to empty text is `some("")`. |
| `env.has(name)` | `bool` | Whether it is set, even to empty text. |
| `env.vars()` | `[(string, string)]` | Every variable as a (name, value) pair, in the order the system gave them, with this program's changes applied and the variables it added at the end. |
| `env.set(name, value)` | `void ! io_error` | Sets the variable for this program: `get` and `vars` answer with it from now on. An empty name, a name with `=` or a zero byte, or a value with a zero byte is an `invalid` error. For one task at a time. |
| `env.remove(name)` | `void ! io_error` | Removes the variable for this program (`get` answers `none`). A variable that is not set is not an error. |

The values are copies, so they stay valid for as long as the program runs.

On Windows, names are compared ignoring ASCII case, as the system does (`env.get("Path")` finds `PATH`), and the hidden entries whose names start with `=` (the per-drive current directories) are not listed by `env.vars()`. On Linux and macOS names are compared exactly.

```pelago
import std.env

fn main() {
    print(env.has("PELAGO_DOCS_SURELY_NOT_SET"), env.get("PELAGO_DOCS_SURELY_NOT_SET"))
    print(env.get("PELAGO_DOCS_SURELY_NOT_SET") ?? "default")
}
```

```text
false none
default
```

## The current directory

Relative paths are read against the program's current directory. It belongs to the whole process, so every task sees a change at once.

| Function | Result | Notes |
| --- | --- | --- |
| `env.currentDir()` | `string ! io_error` | The current directory as a path. Asks the system again with a larger buffer when the path is long, up to 1 MiB; beyond that it is an `invalid` error. |
| `env.setCurrentDir(path)` | `void ! io_error` | Makes `path` the current directory. A path with a zero byte is `invalid`; a missing or unreadable directory gives the system's error. |

```pelago
import std.env
import std.fs

fn main() -> void ! io_error {
    const here = env.currentDir()?
    fs.createDirs("docs_env_demo/inner")?
    env.setCurrentDir("docs_env_demo/inner")?
    fs.writeText("note.txt", "hi")?
    env.setCurrentDir(here)?
    print(fs.readText("docs_env_demo/inner/note.txt")?)
    fs.removeFile("docs_env_demo/inner/note.txt")?
    fs.removeDir("docs_env_demo/inner")?
    fs.removeDir("docs_env_demo")?
}
```

```text
hi
```

Changing directory is process-wide, so a library that changes it and does not change it back surprises everything that uses a relative path afterwards. Prefer building an absolute path with [`std.path`](../io/path.md) when only one file is meant.

## Standard directories

These give the places where a program keeps files. They are computed from the environment alone: none is created, and none is checked for existence.

| Function | Result | Rule |
| --- | --- | --- |
| `env.homeDir()` | `string?` | `HOME` (`USERPROFILE` on Windows). `none` when it is not set or empty. |
| `env.tempDir()` | `string` | `TMPDIR` (`TEMP`, then `TMP` on Windows), or `/tmp` when none is set. Never empty. |
| `env.configDir()` | `string?` | `XDG_CONFIG_HOME`, or `~/.config` (`APPDATA` on Windows). `none` when the home directory is unknown. |
| `env.cacheDir()` | `string?` | `XDG_CACHE_HOME`, or `~/.cache` (`LOCALAPPDATA` on Windows). `none` when the home directory is unknown. |

macOS follows the Linux rules for now.

```pelago
import std.env

fn main() {
    print(env.tempDir().len() > 0)
    print(env.homeDir().unwrapOr("x").len() > 0)
}
```

```text
true
true
```

Use the config directory for settings a user edits, and the cache directory for data that can be made again. A program that cannot find a home directory has nowhere sensible to put either, so it should handle `none` by asking for an explicit path.

## Platforms

The variables work in the interpreter and on Linux (x86-64 and AArch64), Windows (x86-64 and ARM64) and macOS (AArch64). `currentDir` and `setCurrentDir` are built on Linux; on Windows and macOS they answer with an error until those targets are done.

## Related

[std.os](./os.md), [std.path](../io/path.md), [std.fs](../io/fs.md)
