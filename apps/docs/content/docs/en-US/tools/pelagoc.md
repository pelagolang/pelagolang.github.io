---
title: pelago and pelagoc
description: "The driver and the compiler: what each binary does, every pelagoc option, exit statuses and where the two are installed."
---

A Pelago installation has two programs.

- **`pelago`** is the driver, the one you normally type. It runs, builds, checks, formats and tests programs, serves editors and updates itself. See [Command line](./cli.md).
- **`pelagoc`** is the compiler alone. It takes one input, a file or a folder, and checks it, prints its intermediate representation or writes a native executable. It is meant for build systems and other tools that need only that.

The two share the compile code, so `pelagoc prog.pel` and `pelago build prog.pel` do the same work. `pelago` does it itself and does not start `pelagoc`.

## Which one to use

| Task | `pelago` | `pelagoc` |
| --- | --- | --- |
| Type check | `pelago check <path>` | `pelagoc --check <path>` |
| Print the IR | `pelago ir <path>` | `pelagoc --emit=ir <path>` |
| Write an executable | `pelago build [-o out] <path>` | `pelagoc [-o out] <path>` |
| Run a program | `pelago run <path>` | not available |
| Format, test, debug, editor support, self update | yes | not available |

## Usage

```text
pelagoc [options] <file or directory>
```

| Option | Effect |
| --- | --- |
| `--emit=exe` | Write a native executable. This is the default. |
| `--check` | Parse, resolve names and check types. Writes nothing and takes no other option into account. |
| `--emit=ir` | Check, lower, verify and print the IR. |
| `-o <file>` | Name of the executable. |
| `--no-opt` | Skip the optimiser. |
| `--target=linux`, `--target=windows` | Operating system of the executable. |
| `--arch=x86_64`, `--arch=aarch64` | Processor of the executable. |
| `--leak-check` | Build with allocation counting. |
| `--lib-path=<dir>` | Also look for the libraries of foreign functions here. |
| `--symbols` | Keep symbol names in the executable. |
| `--timings` | Print the time each compiler phase took. |
| `--version [--verbose]` | Print the version. |
| `--help`, `-h` | Print the options. |

Without `-o`, the executable is named after the input and written to the current folder, with `.exe` added for Windows. If the input is a folder in the current folder, that name is already taken by the folder, so give `-o`:

```sh
pelagoc hello.pel
pelagoc -o app src
pelagoc --check src
pelagoc --target=windows hello.pel
```

`pelagoc` accepts one input. An option it does not know is an error, with the nearest name suggested: `--no-opts` answers ``did you mean `--no-opt`?``.

## Errors and exit status

Diagnostics go to standard error as `path:line:col: error: message`.

| Status | Meaning |
| --- | --- |
| 0 | Success. |
| 1 | The program does not compile. |
| 2 | Bad usage, such as no input or two inputs, or an input that cannot be read. |

## Where the two are installed

Release archives, the `.deb`, `.rpm`, `.pkg` and `.msi` installers, the install scripts and `cargo install` all provide both, in the same folder. [`pelago self update`](../releases/self-update.md) updates `pelagoc` too when it sits beside `pelago`. It does not add it to an installation that has only `pelago`; run the install script again for that.

Editors use `pelago lsp`, so an editor setup needs only `pelago` on `PATH`.

## Related

[Command line](./cli.md), [Targets](./targets.md), [Installing](../releases/installing.mdx)
