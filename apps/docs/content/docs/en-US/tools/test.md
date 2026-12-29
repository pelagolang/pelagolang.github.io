---
title: Testing
description: "pelago test: test blocks, tests/ folders, filters, JSON output, how a test passes or fails, and the editor integrations."
---

`pelago test <path>` runs the tests of a file or a package and reports which ones stopped. A test passes when it ends and fails when the program stops: a failed `assert`, a `panic`, or a trap such as an arithmetic overflow or an index out of range.

```text
pelago test [--filter text] [--list] [--json] [--interp | --native | --compare] [--no-opt] <path>
```

## Writing tests

Tests live in a `tests/` folder, at any level of the package. There are two ways to write one, and a package can use both.

**A `test` block** is a named group of checks in a file of that folder. The name is a string. A block without a name is allowed, and is listed by its line number. Test blocks are written at the top level of a file.

```pelago frag
/// tests/math.pel
fn double(x: int) -> int = x * 2

test "doubles" {
    assert(double(2) == 4)
}
```

`pelago test` does not run a block that is written anywhere else, such as beside the code it checks. `pelago check`, `run` and `build` still type check such a block, and never run it.

A test file imports the code it checks, so what it uses has to be `pub`. For a `math.pel` at the root of the package, `tests/math.pel` starts with `import { add } = ..math`.

**A file in a `tests/` folder** is a test as a whole: its `main` is the test, and the file passes when `main` ends. This applies to a file without `test` blocks. Use this form for tests that need their own set-up, or that should read like a program. The file may import the rest of the package like any other module.

```pelago
fn main() {
    const xs = [3, 1, 2]
    assert(xs.len() == 3)
    print("ok")
}
```

```text
ok
```

## Running

```sh
pelago test .
```

Give the path of the package folder. A single file, or the `tests/` folder itself, has no tests to find.

Each test runs on its own. The output of a test is kept and shown only when the test fails, so passing tests stay quiet.

```text
ok    tests.math: adds
FAIL  tests.math: fails on purpose
      assertion failed at ./tests/math.pel:8
          8 |     assert(add(1, 1) == 3)
ok    tests.smoke

3 tests: 2 passed, 1 failed
```

A block is labelled `module: name`, or `module:line` when unnamed. A file without blocks is labelled by its module. The exit status is `0` when every test passed, `1` when a test failed or the package does not compile, and `2` for a usage error or a path that cannot be read.

A package is checked only when it contains at least one test. A path with no tests prints `no tests` and exits with `0`.

## Options

| Option | Effect |
| --- | --- |
| `--filter text` | Run only the tests whose label contains `text`. `--filter adds` runs `tests.math: adds`; `--filter tests.smoke` runs that file. |
| `--list` | Print the labels of the tests and run none. |
| `--json` | Print the results as one JSON array. With `--list`, the tests without results. |

## Native and interpreted runs

On Linux and Windows the tests run as native code, as `pelago run` does: the package is built once and every test is a process of its own. On macOS they run in the interpreter.

| Option | Effect |
| --- | --- |
| `--native` | Run as native code, on macOS too. |
| `--interp` | Run in the interpreter, without building first. |
| `--compare` | Run every test both ways. A test on which they differ, in outcome or output, fails: that points at a compiler bug. |
| `--no-opt` | Test the unoptimised build. |

A test that ends the program with `os.exit` and a status other than 0 fails.

## JSON output

`--json` prints one object per test, in source order.

```json
[{"name":"adds","module":"tests.math","file":"./tests/math.pel","line":3,"outcome":"passed","message":"","output":""},
 {"name":"fails on purpose","module":"tests.math","file":"./tests/math.pel","line":7,"outcome":"failed","message":"assertion failed at ./tests/math.pel:8","output":""}]
```

| Field | Meaning |
| --- | --- |
| `name` | The name of the block; empty for an unnamed block and for a file without blocks. |
| `module` | The module path, such as `tests.math` or `geometry.tests.shapes`. |
| `file`, `line` | Where the test is written. |
| `outcome` | `passed` or `failed`. |
| `message` | Why it failed, with the line of the failure; empty when it passed. |
| `output` | Everything the test printed, standard output and the panic message included. |

Editors and CI use this form. With `--list`, each object has only `name`, `module`, `file` and `line`.

## In your editor

- **VS Code** (extension 0.4.0 and later) shows the tests in the Testing view, runs one or all of them, and has the commands Pelago: Run Test, Pelago: Run All Tests and Pelago: Debug Test. The language server adds a **Run test** code lens above each test block.
- **Zed** has a run button next to each `test` block and next to `main`, and the tasks `pelago test`, `pelago run`, `pelago build`, `pelago check` and `pelago fmt`.

See [Editors](../getting-started/editors.md) and [Debugger](./debugger.md).

## Related

[test blocks](../guide/meta/test.md), [Command line](./cli.md), [Errors](../guide/errors/index.md)
