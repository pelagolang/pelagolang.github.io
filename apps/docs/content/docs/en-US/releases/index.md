---
title: Releases
description: How Pelago is versioned and released, and where to get a build.
---

Pelago is released as the `pelago` tool: the compiler, formatter, language server and updater are all in the one executable. A second small executable, `pelagoc`, is the compiler on its own ([pelago and pelagoc](../tools/pelagoc.md): check, print the IR, write an executable) for build systems and editors that only need that. Both are static binaries and ship together in every archive, package and installer, so there is nothing else to install.

| Page | What it covers |
| --- | --- |
| [Installing](./installing.mdx) | The install scripts, the installers for each system, and the plain archives. |
| [Channels](./channels.md) | Stable, beta, rc and nightly: what each one is and how often it changes. |
| [Versioning](./versioning.md) | The version numbers, what `0.x` means, and what is promised at `1.0.0`. |
| [Self update](./self-update.md) | `pelago self update`: update the tool you have installed. |
| [Verifying a download](./verifying.md) | Checksums and signatures, and the warnings Windows and macOS show. |

## Where releases live

Releases are published on the [releases page of pelagolang/pelago](https://github.com/pelagolang/pelago/releases). Each one has:

- an archive for every system (`pelago-<version>-<system>.tar.gz`, or `.zip` for Windows) holding the binary and the licence files;
- an installer for most systems (`.deb`, `.rpm`, `.pkg` or `.msi`);
- a `SHA256SUMS` file listing the SHA-256 of every file above, and a `SHA256SUMS.sig` signature over it.

## Supported systems

| Operating system | x86-64 | AArch64 (ARM64) |
| --- | --- | --- |
| Linux | yes | yes |
| macOS | yes (Intel) | yes (Apple silicon) |
| Windows | yes | yes |

The Linux builds are static, so they run on any distribution. The Windows builds link the C runtime statically, so no Visual C++ redistributable is needed.

## Language, extensions and site

The tool has one version for everything in it. The editor extensions, the tree-sitter grammar and this website follow the language version they support. The package manager, [Islet](../tools/islet.md), is versioned on its own.
