---
title: Testing
description: "pelago test: test blocks, tests/ folders, filters, JSON output, how a test passes or fails, and the editor integrations."
---

`pelago test <path>` runs the tests of a file or a package and reports which ones stopped. A test passes when it ends and fails when the program stops: a failed `assert`, a `panic`, or a trap such as an arithmetic overflow or an index out of range.

```text
pelago test [--filter text] [--list] [--json] <path>
```

## Writing tests

There are two ways to write one, and a package can use both.

**A `test` block** is a named group of checks next to the code it checks. The name is a string. A block without a name is allowed, and is listed by its line number.

```pelago
fn add(a: int, b: int) -> int = a + b

test "adds" {
    assert(add(1, 2) == 3)
}

fn main() {
    print(add(1, 2))
}
```

```text
3
```

A program that is built or run ignores its `test` blocks, so tests cost nothing in the executable. Test blocks are written at the top level of a file. Everything else in the file is visible to them, private functions included.

**A file in a `tests/` folder** is a test as a whole: its `main` is the test, and the file passes when `main` ends. Use this form for tests that need their own set-up, or that should read like a program. The folder can be at any level of the package, and the file may import the rest of the package like any other module.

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
pelago test src/math.pel
```

Each test runs on its own, in the interpreter. The output of a test is kept and shown only when the test fails, so passing tests stay quiet.

```text
ok    math: adds
FAIL  math: fails on purpose
      assertion failed at ./math.pel:8
          8 |     assert(add(1, 1) == 3)
ok    tests.smoke

3 tests: 2 passed, 1 failed
```

A test is labelled `module: name`, `module:line` for an unnamed block, or just the module for a file in `tests/`. The exit status is `0` when every test passed, `1` when a test failed or the package does not compile, and `2` for a usage error or a path that cannot be read.

A package is checked only when it contains at least one test. A path with no tests prints `no tests` and exits with `0`.

## Options

| Option | Effect |
| --- | --- |
| `--filter text` | Run only the tests whose label contains `text`. `--filter adds` runs `math: adds`; `--filter tests.` runs every file in a `tests/` folder. |
| `--list` | Print the labels of the tests and run none. |
| `--json` | Print the results as one JSON array. With `--list`, the tests without results. |

`--native` is not available yet: tests run in the interpreter.

## JSON output

`--json` prints one object per test, in source order.

```json
[{"name":"adds","module":"math","file":"./math.pel","line":3,"outcome":"passed","message":"","output":""},
 {"name":"fails on purpose","module":"math","file":"./math.pel","line":7,"outcome":"failed","message":"assertion failed at ./math.pel:8","output":""}]
```

| Field | Meaning |
| --- | --- |
| `name` | The name of the block; empty for an unnamed block and for a file in `tests/`. |
| `module` | The module path, such as `math` or `geometry.shapes`. |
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
