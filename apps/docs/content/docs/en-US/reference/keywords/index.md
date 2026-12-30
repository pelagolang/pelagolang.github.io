---
title: Keywords
description: "Every reserved word: hard and soft keywords, where each is used, and the familiar words Pelago does not have. One page per group."
---

A keyword is a word the language gives a meaning to. There are two kinds.

- A **hard** keyword is reserved everywhere. It can never be a variable, field or function name.
- A **soft** keyword is special in one position only and is an ordinary name everywhere else. `from`, `to`, `step` and `it` stay usable as names, and a set can have a `union` method.

`pelago keywords` prints both lists from the compiler, and `pelago keywords --json` prints them for tools. This section lists every word with its meaning, grouped by what it is for.

| Group | Words |
| --- | --- |
| [Declarations](./declarations.md) | `var` `const` `fn` `struct` `enum` `interface` `impl` `obj` `type` `mod` `pkg` `import` `export` `use` `pub` `priv` `ext` `meta` `macro` `union` `static` `operator` `init` `deinit` `new` `delete` |
| [Inheritance](./inheritance.md) | `open` `abstract` `override` `final` `super` |
| [Access modes](./access-modes.md) | `let` `inout` `sink` `copy` `any` |
| [Control flow](./control-flow.md) | `if` `else` `unless` `switch` `case` `default` `guard` `for` `in` `of` `while` `do` `loop` `break` `continue` `return` `defer` `become` `yield` `step` `is` `to` `from` `it` `where` |
| [Values and names](./values.md) | `true` `false` `none` `self` `Self` |
| [Safety and the edges](./safety.md) | `unsafe` `linear` `once` `async` `await` `test` `asm` `volatile` `atomic` |
| [Concurrency](./concurrency.md) | `scope` `spawn` `chan` `select` |

## Reserved for later

Some words name constructs that are not built yet, or are held back so programs written today keep working later. Each group page marks them. Unless a word is marked soft, it cannot be used as a name even though it does nothing yet, and the compiler says that it is reserved.

## Words that are not in Pelago

Several familiar words are deliberately absent. The lexer treats them as ordinary names, and the compiler answers with a hint that names the Pelago form.

| Word | Use instead |
| --- | --- |
| `class`, `extends`, `implements` | `struct` for values, `obj` for heap objects; inheritance is `obj dog : animal`. |
| `match`, `when` | `switch` ([Pattern matching](../../guide/switch/index.md)). |
| `null`, `nil`, `undefined` | `none` with `option<T>`. |
| `try`, `catch`, `throw`, `finally` | `result<T, E>` and `?`; there are no exceptions ([Errors](../../guide/errors/index.md)). |
| `function`, `func`, `def`, `fun`, `lambda` | `fn`, and closures written `x ~> x * 2`. |
| `this` | `self`. |
| `and`, `or`, `not`, `xor` | `&&`, `||`, `!`, `^`; there are no word operators. |
| `extern` | `ext`. |
| `comptime`, `constexpr` | `meta` ([Compile-time code](../../guide/meta/index.md)). |
| `inline` | the `@inline_always` attribute ([attributes](../../guide/attributes/index.md)). |
| `public` | `pub`. |
| `elif` | `else if`. |
| `foreach` | `for x of items`. |
| `goto` | loops with `break` and `continue`. |
| `module`, `namespace`, `package` | `mod`. |

## Related

[Lexical structure](../lexical/index.md), [Operators](../operators/index.md)
