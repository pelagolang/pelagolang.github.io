---
title: Testing
description: "pelago test: test blocks, tests/ folders, property tests, filters, JSON output, how a test passes or fails, and the editor integrations."
---

`pelago test <path>` runs the tests of a file or a package and reports which ones stopped. A test passes when it ends and fails when the program stops: a failed `assert`, a `panic`, or a trap such as an arithmetic overflow or an index out of range.

```text
pelago test [--filter text] [--list] [--json] [--interp | --native | --compare] [--no-opt]
            [--cases n] [--seed n|random] [--replay token] <path>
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

## Property tests

A `test` block can take parameters. `pelago test` then runs it many times with generated values, so the block states something that holds for every input.

```pelago frag
/// tests/lists.pel
fn largest(xs: [int]) -> int {
    var best = 0
    for x of xs {
        if x > best { best = x }
    }
    best
}

test "the largest is in the list" (xs: [int]) {
    assume(xs.len() > 0)
    assert(xs.contains(largest(xs)))
}
```

`largest` is wrong for a list of negative numbers. The run finds such a list and then shrinks it to a small one:

```text
FAIL  tests.lists: the largest is in the list  (after 2 cases, shrunk 97 times)
      assertion failed at ./tests/lists.pel:11
         11 |     assert(xs.contains(largest(xs)))
      xs = [-1]
      replay: pelago test . --replay b9aae52a-1.1.0
```

Values are generated for every integer type, `bool`, `float`, `char`, `string`, and lists, optional values and tuples of these. Ends of ranges and numbers near zero are drawn often, and floats include the infinities and NaN.

`from` narrows a parameter to a range or to the values of a list:

```pelago frag
test "percentages stay in range" (part: int from 0..=100, unit: string from ["%", "pc"]) {
    assert(part <= 100)
}
```

`assume(condition)` throws the current case away when the condition is false. A test fails when more than nine in ten cases are thrown away; narrow the values with `from` instead.

The values of a test depend only on its label and the seed, so two runs of unchanged code try the same cases. The printed `--replay` token runs the failing case again. A token stops matching when the parameters of its test change, and the report says so.

### Your own types

`@derive(arbitrary)` lets a `struct` or an `enum` be the type of a parameter. It writes a function named after the type, `pointArbitrary` for `point`, so the module imports `std.gen`. A test that imports the type with `import { point } = ..geo` gets the function with it. A generic type cannot derive it.

```pelago
import std.gen

@derive(arbitrary)
struct point {
    pub x: int8
    pub y: int8
}

fn main() {
    print("ok")
}
```

```text
ok
```

`from` also takes a generator function, for values that must follow a rule. It draws from the `tape` it is given:

```pelago frag
import std.gen

fn digit(inout t: gen.tape) -> int = t.between!(0, 9)

fn sortedDigits(inout t: gen.tape) -> [int] {
    var xs = t.list!(0, 20, digit)
    xs.sort!()
    xs
}

test "the first is the smallest" (xs: [int] from sortedDigits) {
    assume(xs.len() > 0)
    for x of xs { assert(xs[0] <= x) }
}
```

A generator needs no code for shrinking, and a shrunk value still follows its rules.

| Call on a `tape` | Gives |
| --- | --- |
| `below!(n)` | A number from 0 up to, not including, `n`. |
| `between!(lo, hi)` | A number from `lo` to `hi`, both included. |
| `whole!()`, `real!()`, `boolean!()`, `letter!()`, `text!()` | Any `int`, `float`, `bool`, `char` or `string`. |
| `oneOf!(xs)` | One of the values of a list. |
| `weighted!(weights)` | An index, chosen in proportion to the weights. |
| `list!(lo, hi, item)` | A list of `lo` to `hi` values made by the function `item`. |

### Keeping a failure

`@replay` runs a failure that was found before the generated cases, so it stays tested. `@cases` sets how many cases a test runs; `--cases` wins over it.

```pelago frag
@cases(500)
@replay("20842931-7d0")
test "small" (n: int) {
    assert(n < 1000 || n > 1000)
}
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
| `--cases n` | Run each property test on `n` cases instead of 100. |
| `--seed n` | Generate the values from this seed; `--seed random` takes one from the clock. |
| `--replay token` | Run a property test on the values that a failure reported. |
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

A failed property test has three more fields: `cases`, the number of cases run up to the failure, `inputs`, a list of `name` and `value` pairs, and `replay`, the token.

Editors and CI use this form. With `--list`, each object has only `name`, `module`, `file` and `line`.

## In your editor

- **VS Code** (extension 0.4.0 and later) shows the tests in the Testing view, runs one or all of them, and has the commands Pelago: Run Test, Pelago: Run All Tests and Pelago: Debug Test. The language server adds a **Run test** code lens above each test block.
- **Zed** has a run button next to each `test` block and next to `main`, and the tasks `pelago test`, `pelago run`, `pelago build`, `pelago check` and `pelago fmt`.

See [Editors](../getting-started/editors.md) and [Debugger](./debugger.md).

## Related

[test blocks](../guide/meta/test.md), [Command line](./cli.md), [Errors](../guide/errors/index.md)
