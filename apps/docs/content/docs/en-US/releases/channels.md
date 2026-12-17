---
title: Channels
description: Stable, beta, rc and nightly, and how a build moves between them.
---

A channel is a promise about how much a build has been tested and how often it changes. The channel is part of the version text, so you can read it off any build.

| Channel | Version looks like | Changes | Use it for |
| --- | --- | --- | --- |
| stable | `0.1.0` | A release when it is ready | Everyday use. The only channel marked **Latest** on the releases page. |
| beta | `0.2.0-beta.1` | Fixes only, once cut | Trying the next minor release early. |
| rc | `0.2.0-rc.1` | Blockers only | The last check before a release. |
| nightly | `0.2.0-nightly.20261217+1d95ba5` | Every day that `main` has changed | The newest work, with no promise. |

Beta, rc and nightly are marked as pre-releases on GitHub. Between versions the order is: nightly, then beta, then rc, then the stable release of the same number.

## Stable

A stable version is `X.Y.Z`, tagged `vX.Y.Z`. A patch release (`X.Y.Z` with a new `Z`) is cut from the release branch and goes straight to stable. A new minor or major version goes through beta and rc first.

## Beta

When `main` is ready for a new minor version, a branch `release/X.Y` is cut and the first beta is `vX.Y.0-beta.1`. On the branch only fixes are accepted; each fix makes a new beta.

## Release candidate

A release candidate is `vX.Y.0-rc.N`. It soaks for at least one month. If a blocker turns up, the fix makes a new candidate and the month starts again. When a candidate survives the month, **the same commit** is released as stable: nothing changes between the last rc and the release.

## Nightly

A nightly is built every day, from `main`, when the commit has passed all of the project's checks. It is not tied to a release: the number is the next minor version, the build date and the short commit, such as `0.2.0-nightly.20261217+1d95ba5` (before the first stable release it is `0.1.0-nightly...`).

All nightlies go on one rolling release called `nightly`, which keeps the last 14 builds. Nothing there is meant for production.

## Choosing a channel

```sh
pelago self update --channel beta
```

`pelago self update` moves you to the newest build of a channel and remembers it. The install scripts take the same `--channel` option. See [Self update](./self-update.md).
