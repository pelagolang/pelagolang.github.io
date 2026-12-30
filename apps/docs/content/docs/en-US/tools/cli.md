---
title: Command line
description: "Every pelago command and its options, and the pelagoc compiler."
---

An installation has two programs: `pelago`, the driver described on this page, and `pelagoc`, the compiler alone. See [pelago and pelagoc](./pelagoc.md) for the difference and for the options of `pelagoc`.

```text
pelago <command> [options] [path]
pelagoc [options] <path>
```

A `path` is a `.pel` file or a folder. With a folder, all the files in it are compiled as one package, so they can import each other.

## Everyday commands

| Command | What it does |
| --- | --- |
| `pelago check <path>` | Parse, resolve names and check types. Prints the errors and a summary such as `18 modules, 1856 definitions, 0 errors`. |
| `pelago explain [code]` | What an error code means, with a failing program and the fixed one. See [Error codes](../reference/errors/index.md). |
| `pelago run <path>` | Build machine code in memory and run `main`. |
| `pelago build [-o out] <path>` | Write a native executable. |
| `pelago fmt [--check] <path>...` | Format source files. See [Formatter](./formatter.md). |
| `pelago test [--filter text] [--list] [--json] [--interp \| --native \| --compare] [--no-opt] [--cases n] [--seed n\|random] [--replay token] <path>` | Run the tests in the `tests/` folders of a package. See [Testing](./test.md). |
| `pelago dap` | Run the debug adapter on standard input and output. See [Debugger](./debugger.md). |
| `pelago lsp` | Run the language server on standard input and output. See [Language server](./language-server.md). |
| `pelago serve` | Stay running and take requests to check, build, run or test. See [Serve](#serve). |

## `run`

| Option | Effect |
| --- | --- |
| `--no-opt` | Skip optimisation. |
| `--interp` | Run in the IR interpreter instead of native code. |
| `--opt` | With `--interp`: optimise the IR first. |
| `--stats` | Print IR statistics; with `--interp`, also the number of steps taken. |
| `--leak-check` | Report allocations that are still live at the end. |
| `--timings` | Print the time each compiler phase took. |
| `--cache` | Keep the executable and run it again while nothing changed. After a change, reuse the optimiser's work on unchanged functions. |
| `--lib-path=<dir>` | Also look for the libraries of [foreign functions](../reference/declarations/foreign-functions.md) here. |
| `--tier=1`, `--tier=auto` | Run inside the compiler: build quickly first, and with `auto` rebuild hot code with the optimiser while the program runs. A program that cannot run this way (it calls foreign functions, or uses files or the arguments) is built the ordinary way, and a note says so. |
| `--profile-out=<file>` | Run in the interpreter and write how often each function called each other one. See [Profile-guided builds](#profile-guided-builds). |
| `--sandbox` | Run code you do not trust. See [Sandbox](#sandbox). |

`run` ends with the exit status of your program. A compile error ends it with status 1.

### Sandbox

`pelago run --sandbox <path>` runs the program in a separate process, in the interpreter, and prints what happened as one JSON object. The program cannot use files. These options set its limits:

| Option | Limit |
| --- | --- |
| `--fuel=<n>` | How much work the program may do. |
| `--memory-mb=<n>` | Memory. |
| `--timeout-ms=<n>` | Time on the clock. |
| `--cpu-secs=<n>` | Processor time. |
| `--max-output=<n>` | Bytes of output. |

The operating system also holds the process to these rules, as a second layer:

| System | What the system refuses |
| --- | --- |
| Linux (x86-64, ARM64) | Opening files, the network and new processes. |
| macOS | Files, the network and new processes. |
| Windows | New processes and changing your files. Windows still lets the process read files and use the network. |

## `build`

| Option | Effect |
| --- | --- |
| `-o <file>` | Output file name. |
| `--no-opt` | Do not optimise. |
| `--target=linux`, `--target=windows` | Operating system of the executable. |
| `--arch=aarch64` | Build for 64-bit ARM (Linux, Windows and, with `--target=macos`, macOS). The default is x86-64. |
| `--leak-check` | Build with allocation counting; the program exits with status 3 and reports `leaked N allocation(s)` if memory remains. |
| `--heap=pelago`, `--heap=asm` | Which memory allocator the program gets. Windows and macOS programs get the one written in Pelago by default, Linux programs the assembly one. **`--heap=pelago` is experimental on Linux.** |
| `--stats`, `--timings` | Compiler diagnostics. |
| `--cache` | Reuse the optimiser's work on functions that did not change since the last build. The executable is the same. |
| `--profile-use=<file>` | Build with a [profile](#profile-guided-builds). |
| `--jit` | Make an executable that compiles its program when it starts. See [Compiling at start](#compiling-at-start). |
| `--lib-path=<dir>` | Also look for foreign libraries here; see [finding your own libraries](../reference/declarations/foreign-functions.md#finding-your-own-libraries). |

See [Targets](./targets.md).

## Compiling at start

`pelago build --jit` writes one executable that holds your program in the compiler's intermediate form, with a small
code generator. When it starts, it compiles the program and runs it.

```
pelago build --jit -o sim sim.pel
./sim
```

It prints and exits as a normal build does. It is not faster: it pays for compiling each time it starts, a few
milliseconds for a small program, and the file is about 2 MB, where a normal build is often a few kilobytes.
Use a plain `build` unless you have a reason not to.

It builds for the machine you are on only: Linux and Windows (x86-64 and ARM64), and macOS on Apple Silicon, where the
program cannot use arguments or files. It does not work with foreign functions, `--lib`, `--leak-check`, `--cache` or
`--profile-use`.

## Profile-guided builds

A profile tells the compiler which calls your program makes most, so it can copy a somewhat larger function into a
caller that calls it often.

```
pelago run --profile-out=my.prof main.pel
pelago build --profile-use=my.prof -o main main.pel
```

The measuring run uses the interpreter, which is slow, so give the program a small input. A profile never changes
what a program does. An old or partial one only makes less difference, and many programs gain nothing.

## Serve

`pelago serve` is for tools that compile many times, such as a script or an AI agent. It stays running, reads one request per line on standard input and writes one answer per line on standard output, both as JSON. It opens no network port, and it works the same on Linux, macOS and Windows.

A request and its answer look like this:

```json
{"id":1,"args":["run","hello.pel"],"cwd":"/work","stdin":"","timeout_ms":5000}
{"id":1,"status":0,"stdout":"hello\n","stderr":"","ms":41,"timed_out":false,"truncated":false}
```

| Request field | Meaning |
| --- | --- |
| `args` | Required. What would follow `pelago` on a command line. It starts with `check`, `ir`, `build`, `run` or `test`. |
| `id` | Copied into the answer. |
| `cwd` | The folder to work in. |
| `stdin` | Text given to the program that `run` starts. |
| `timeout_ms` | Stop the request after this long. The answer then has `"timed_out": true` and a `status` of `null`. |

`status` is the exit status the command would have had. Each of `stdout` and `stderr` keeps at most 8 MiB, and `truncated` says that something was left out. A request that cannot be served gets `{"id":…,"error":"…"}`. The server ends when its input ends.

Each request runs in a fresh process that has already loaded the core library, so a program that crashes does not affect later requests. The saving is that loading, a few milliseconds per request. Names and types are still checked every time.

To limit what an untrusted program can do, pass `--sandbox` in `args`; see [Sandbox](#sandbox).

## Looking inside the compiler

| Command | Output |
| --- | --- |
| `pelago ir <path>` | Check the program, lower it to the intermediate representation, verify it and print it. |
| `pelago parse <file>` | The syntax tree. `-` reads standard input. |
| `pelago lex <file>` | The tokens. `-` reads standard input. |
| `pelago keywords` | The hard and soft keywords. |
| `pelago tokens` | The operators and punctuation. |
| `pelago highlight <file>` | Colour a file: `--ansi`, `--html`, `--html-page` or `--plain`, with `--theme dark` or `--theme light`. |
| `pelago grammar` | The TextMate grammar used by editors. |

## Capabilities

`pelago capabilities <dir>` lists what a package's source can reach: the network, files, processes, the environment, the clock, random bytes, `unsafe`, C code and raw system calls, each with the file and line. `--json` gives the same as data. With `unsafe`, C or raw system calls the package can do anything. It reads the source, so it counts code that may never run: it is an aid to review, not a sandbox.

`islet capabilities` does this for every locked dependency, and `islet update` reports capabilities a new version adds.

## Exit status

| Status | Meaning |
| --- | --- |
| 0 | Success. |
| 1 | A compile error, or the program stopped (`stopped: ...`). |
| 2 | Bad usage or a broken configuration file; or the status your program passed to `os.exit`. |
| 3 | `--leak-check` found a leak. |
