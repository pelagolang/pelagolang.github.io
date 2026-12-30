---
title: Error codes
description: Every compile error and warning has a code. Look one up here or with pelago explain.
---

The compiler prints a code with each error, as in `error[E0201]`. Each code has a page with a program that
fails, the same program fixed and the reason for the rule. The same text is available offline:

```sh
pelago explain E0201
```

## Syntax

| Code | Meaning |
| --- | --- |
| [E0101](./E0101.md) | a character that means nothing here |
| [E0102](./E0102.md) | a string or interpolation that is never closed |
| [E0103](./E0103.md) | a comment that is not written the Pelago way or never closed |
| [E0104](./E0104.md) | a malformed character, number or escape |
| [E0105](./E0105.md) | a `#` that starts nothing |
| [E0106](./E0106.md) | source that is too large or nested too deeply |
| [E0110](./E0110.md) | something else was expected here |
| [E0111](./E0111.md) | a word from another language |
| [E0112](./E0112.md) | a word reserved for later |
| [E0113](./E0113.md) | a bad format inside `#( )` |
| [E0114](./E0114.md) | a pattern that is written wrongly |
| [E0115](./E0115.md) | `async` or `await` where it cannot go |
| [E0116](./E0116.md) | a loop label already in use |
| [E0117](./E0117.md) | a `for` header that is written wrongly |
| [E0118](./E0118.md) | a calling convention other than `"C"` |
| [E0119](./E0119.md) | an access mode written twice |
| [E0120](./E0120.md) | a modifier or access mode where it does not apply |
| [E0121](./E0121.md) | a declaration whose pattern can fail to match |
| [E0122](./E0122.md) | an `ext` declaration that breaks the rules of C |
| [E0123](./E0123.md) | a wrong `@export` |
| [E0124](./E0124.md) | an attribute in the wrong place or with wrong arguments |
| [E0125](./E0125.md) | a parameter list that is written wrongly |
| [E0126](./E0126.md) | a wrong `init` or `deinit` |
| [E0127](./E0127.md) | a body that is missing or must not be there |
| [E0128](./E0128.md) | a variable without a value |
| [E0129](./E0129.md) | `break`, `continue` or `become` where it cannot go |
| [E0130](./E0130.md) | something `defer` cannot do |
| [E0131](./E0131.md) | a target that cannot be assigned to |
| [E0132](./E0132.md) | arms of a `switch` or `select` that are written wrongly |
| [E0133](./E0133.md) | fields where there can be none |

## Names

| Code | Meaning |
| --- | --- |
| [E0201](./E0201.md) | a name that cannot be found |
| [E0202](./E0202.md) | a name defined twice |
| [E0203](./E0203.md) | a name that could mean two things |
| [E0204](./E0204.md) | something used as a type that is not one |
| [E0205](./E0205.md) | something used as a value that is not one |
| [E0206](./E0206.md) | a private name used from outside |
| [E0207](./E0207.md) | a module or type has no such member |
| [E0208](./E0208.md) | `self`, `Self` or `super` where there is none |
| [E0209](./E0209.md) | a nested `fn` using a variable of the outer function |
| [E0210](./E0210.md) | an import that does not work |
| [E0211](./E0211.md) | a `mod` line that differs from the file name |
| [E0212](./E0212.md) | an attribute nobody knows |

## Types

| Code | Meaning |
| --- | --- |
| [E0301](./E0301.md) | a value of another type than expected |
| [E0302](./E0302.md) | a value that cannot be shown this way |
| [E0303](./E0303.md) | `copy` of a value that cannot be copied |
| [E0304](./E0304.md) | an operator used on a type that lacks it |
| [E0305](./E0305.md) | values that cannot be compared or ordered |
| [E0306](./E0306.md) | a number that does not fit |
| [E0307](./E0307.md) | a field that does not exist |
| [E0308](./E0308.md) | a method that does not exist |
| [E0309](./E0309.md) | a method or function used without calling it |
| [E0310](./E0310.md) | too many or too few arguments |
| [E0311](./E0311.md) | an unknown, repeated or unwanted argument name |
| [E0312](./E0312.md) | an argument or receiver without `inout`, `sink`, `!` or `!!` |
| [E0313](./E0313.md) | a `!`, `!!`, `inout` or `sink` that is not needed |
| [E0314](./E0314.md) | a temporary value where a variable is needed |
| [E0315](./E0315.md) | a value that cannot be called |
| [E0316](./E0316.md) | a type that cannot be built this way |
| [E0317](./E0317.md) | fields left out when building a value |
| [E0318](./E0318.md) | the wrong number of type arguments |
| [E0319](./E0319.md) | a case whose enum cannot be told |
| [E0320](./E0320.md) | an enum without this case |
| [E0321](./E0321.md) | a case given the wrong values |
| [E0322](./E0322.md) | an option or result operator on another type |
| [E0323](./E0323.md) | `?` in a function that cannot pass the failure on |
| [E0324](./E0324.md) | `...` or a list pattern on a value that is not a list |
| [E0325](./E0325.md) | a value that cannot be looped over |
| [E0326](./E0326.md) | a value that cannot be indexed |
| [E0327](./E0327.md) | a position that does not exist |
| [E0328](./E0328.md) | a braid used in a way its shape does not allow |
| [E0329](./E0329.md) | a conversion that cannot work |
| [E0330](./E0330.md) | something that needs `unsafe` |
| [E0331](./E0331.md) | something compile-time code cannot do |
| [E0332](./E0332.md) | a `guard` whose `else` block does not leave |
| [E0333](./E0333.md) | a value missing or not allowed in `return`, `yield`, `break` or `if` |
| [E0334](./E0334.md) | `yield` or `become` where a generator rule forbids it |
| [E0335](./E0335.md) | a closure that differs from the function type expected |
| [E0336](./E0336.md) | a `main` with the wrong signature |
| [E0337](./E0337.md) | a view or function value stored where it would outlive its source |
| [E0338](./E0338.md) | a bit field used as if it had an address |
| [E0339](./E0339.md) | a `@c struct`, bit field or `@union` that C cannot have |
| [E0340](./E0340.md) | a type that cannot cross to C |
| [E0341](./E0341.md) | a type that contains itself without a `box` |
| [E0342](./E0342.md) | a type that cannot be worked out |
| [E0343](./E0343.md) | a built-in or generic type written wrongly |
| [E0344](./E0344.md) | a file that cannot be embedded |
| [E0345](./E0345.md) | a mistake in an `asm` block |
| [E0346](./E0346.md) | a `lanes` type or operation that does not exist |

## Interfaces and switch

| Code | Meaning |
| --- | --- |
| [E0401](./E0401.md) | a `switch` or pattern that does not cover everything |
| [E0402](./E0402.md) | a pattern that can never match this value |
| [E0403](./E0403.md) | alternatives of a `case` that bind differently |
| [E0404](./E0404.md) | a pattern that leaves fields out |
| [E0405](./E0405.md) | a type that lacks what a type parameter needs |
| [E0406](./E0406.md) | an `impl` or method for a type of another package |
| [E0407](./E0407.md) | an interface that is not fully provided |
| [E0408](./E0408.md) | a method that differs from the interface |
| [E0409](./E0409.md) | an operator interface implemented or bounded wrongly |
| [E0410](./E0410.md) | a type that cannot be extended this way |
| [E0411](./E0411.md) | an `override` that breaks the rules |
| [E0412](./E0412.md) | an `abstract` type created directly |

## Ownership

| Code | Meaning |
| --- | --- |
| [E0501](./E0501.md) | a value used after it was moved |
| [E0502](./E0502.md) | a view used after its source changed or moved |
| [E0503](./E0503.md) | a view that would outlive what it points to |
| [E0504](./E0504.md) | a `linear` value that is not consumed |
| [E0505](./E0505.md) | a `linear` value where it cannot be |
| [E0506](./E0506.md) | a list changed while a loop goes over it |
| [E0507](./E0507.md) | moving out a value that is not owned here |
| [E0508](./E0508.md) | changing something that is read-only |
| [E0509](./E0509.md) | a closure that needs a different capture |
| [E0510](./E0510.md) | a once-only closure used where it could run twice |
| [E0511](./E0511.md) | `become` with something that would be gone |
| [E0512](./E0512.md) | data that threads cannot share this way |
| [E0513](./E0513.md) | a value used and changed by the same call |
| [E0514](./E0514.md) | changing the length of a window or fixed array |
| [E0515](./E0515.md) | giving away a value that belongs to a module |
| [E0516](./E0516.md) | a module `var` that threads would share |
| [E0517](./E0517.md) | a dependency calling `workers` |
| [E0518](./E0518.md) | a closure that outlives its function but uses a variable in place |

## Promises

| Code | Meaning |
| --- | --- |
| [E0601](./E0601.md) | a `@leaf` function that makes a call or keeps a stack slot |
| [E0602](./E0602.md) | a `@checkfree` function that keeps an index test |
| [E0603](./E0603.md) | an `@inline_always` function with a call left to it |
| [E0604](./E0604.md) | a `@noalloc` function that can allocate or free |
| [E0605](./E0605.md) | a `@nowait` function that can sleep, block or yield |
| [E0606](./E0606.md) | a `@pure` function that reaches the outside world or shared state |

## Packages and compile-time code

| Code | Meaning |
| --- | --- |
| [E0701](./E0701.md) | a `meta if` condition that cannot be decided |
| [E0702](./E0702.md) | an error raised by compile-time code |
| [E0703](./E0703.md) | a `derive` that cannot work for this type |
| [E0704](./E0704.md) | a `@regex` pattern that cannot work |
| [E0705](./E0705.md) | a `@regex` struct that does not fit its pattern |
| [E0706](./E0706.md) | something that cannot be exported to C |

## Warnings

| Code | Meaning |
| --- | --- |
| [W0201](./W0201.md) | a use of a deprecated name |
| [W0202](./W0202.md) | `@deprecated` written in a comment, where it does nothing |
| [W0203](./W0203.md) | a `pelago.yaml` setting that does nothing |
| [W0401](./W0401.md) | a case that can never match |
| [W0701](./W0701.md) | a note printed by compile-time code |
| [W0702](./W0702.md) | a `@regex` pattern that needs the budgeted search |
