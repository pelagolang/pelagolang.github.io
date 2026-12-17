---
title: Versioning
description: The version numbers, what 0.x means, and the promise at 1.0.0.
---

Pelago uses [semantic versioning](https://semver.org): `MAJOR.MINOR.PATCH`.

## One version for the tool

The compiler, formatter, language server and updater are one program, so there is one version for all of them. A release is the git tag `vX.Y.Z` in [pelagolang/pelago](https://github.com/pelagolang/pelago). The standard library and the core library are part of the tool and share its version.

Things that are not the tool follow their own rules:

- [Islet](../tools/islet.md), the package manager, has its own version.
- The editor extensions, the tree-sitter grammar and this website follow the language version they support.

## Before 1.0.0

The first release is `0.1.0`. While the major version is `0`:

- a minor version (`0.1` to `0.2`) may change the language or the library in ways that break existing programs;
- a patch version (`0.1.0` to `0.1.1`) only fixes bugs;
- every breaking change is listed under *Breaking changes* in the changelog of its release.

## From 1.0.0

`1.0.0` is released when the language is frozen. From then on:

- a patch version fixes bugs and breaks nothing;
- a minor version adds things and breaks nothing that worked;
- only a major version may break existing programs.

## Reading a version

| Text | Meaning |
| --- | --- |
| `0.1.0` | A stable release. |
| `0.2.0-beta.3` | The third beta of 0.2.0. |
| `0.2.0-rc.1` | The first release candidate of 0.2.0. |
| `0.2.0-nightly.20261217+1d95ba5` | The nightly built on 17 December 2026 from commit `1d95ba5`. |

`pelago --version` prints this text. See [Channels](./channels.md) for what each kind means.
