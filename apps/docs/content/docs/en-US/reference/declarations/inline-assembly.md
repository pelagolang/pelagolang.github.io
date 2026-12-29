---
title: Inline assembly
description: "asm blocks: processor instructions written inside a Pelago function."
---

An `asm` block writes processor instructions inside a function, for what the language does not offer: timers, barriers, special atomics, system calls and vector instructions. Pelago assembles it itself, so no other assembler is needed.

```pelago
fn add_with_carry(a: uint64, b: uint64) -> (uint64, bool) {
    var sum = a
    var carry = false
    meta if target.arch == x86_64 {
        unsafe {
            asm x86_64 (sum!, b, carry!) {
                "add #sum, #b"
                "setc #carry"
            }
        }
    } else {
        unsafe {
            asm aarch64 (sum!, b, carry!) {
                "adds #sum, #sum, #b"
                "cset #carry, cs"
            }
        }
    }
    (sum, carry)
}

fn main() {
    const r = add_with_carry(1, 2)
    print(r.0)
    print(r.1)
}
```

```text
3
false
```

## The shape of a block

```text
asm <architecture> (<operands>) clobbers (<registers>) {
    "one instruction or label per string"
}
```

- The architecture is `x86_64` or `aarch64` and must be the one you build for. Put code for both under `meta if target.arch`.
- The operand list and `clobbers` can be left out.
- `#name` in a line is the register of that operand, at the width of its type.
- x86-64 uses Intel order: destination first.
- Numbers are written without `#`: `mov x0, 1`.

## Operands

| written | meaning |
|---|---|
| `x` or `in x` | the register holds `x`; the block must not change it |
| `x!`, `out x` or `inout x` | the register holds `x`, and `x` takes its value at the end. `x` must be a `var` or `inout` |
| `name = value` | a value that is not a variable, under a name |
| `... in rax` | in that register, not one the compiler picks |

Operands are integers up to 64 bits, `bool`, `ptr`, `float32` and `float64`. A `bool` that comes back is 0 or 1. A `char` can be read but not changed.

## Registers and clobbers

A block may change only its changed operands and the registers in `clobbers`. Changing any other is a compile error. The stack pointer may move as long as the block puts it back.

The compiler assumes a block can read and write any memory and destroys the flags. It never removes one.

Reserved: `rsp` and `rbp` on x86-64; `x18`, `x29`, `x30` and `sp` on AArch64.

## Instructions

| | x86-64 | AArch64 |
|---|---|---|
| Moves and arithmetic | yes, with `lea`, `cmovCC`, `mul`, `div`, shifts and rotates | yes, with `movz`/`movk`, `csel`, `madd`, `umulh`, bit fields, `ccmp` |
| Branches | `jmp`, `jCC` to labels | `b`, `b.cond`, `cbz`, `tbz` to labels |
| Atomics and barriers | `lock`, `xadd`, `cmpxchg`, fences | exclusives, `cas`, `ldadd`, `swp`, `dmb`, `dsb` |
| Vectors | SSE to SSE4 and AVX forms (`v...`) on `xmm` and `ymm` | NEON on `v0.4s` and friends, `ld1`/`st1`, `q` loads |
| System | `syscall`, `rdtsc`, `cpuid`, `rep movs`/`stos` | `svc`, `mrs`, `msr`, cache maintenance |

`call` and `ret` are not accepted: a block runs to its end. For an instruction that is missing, write its bytes with `byte 0x0f, 0x31` (x86-64) or `word 0xd503201f` (AArch64), and list what it changes in `clobbers`.

## Safety and where it runs

`asm` needs `unsafe`, and a `@noalloc` function cannot contain it. It runs in `build`, `run` and `build --jit`. The interpreter (`run --interp`), the sandbox and compile-time code refuse it.
