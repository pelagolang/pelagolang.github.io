---
title: Self update
description: Update an installed pelago with pelago self update.
---

```sh
pelago self update [--channel stable|beta|rc|nightly] [--version X.Y.Z] [--check] [--allow-unsigned]
```

`pelago self update` finds the newest build of a channel for your system and replaces the running `pelago` with it. It works on a copy put in place by the [install scripts](./installing.mdx) or unpacked from an archive. A copy installed by a system package should be updated with the package instead.

| Option | Effect |
| --- | --- |
| `--channel` | The channel to follow: `stable`, `beta`, `rc` or `nightly`. |
| `--version X.Y.Z` | Install that exact release, older or newer. |
| `--check` | Say what would be installed, and change nothing. |
| `--allow-unsigned` | Go on with the SHA-256 check alone when the signature cannot be checked. |

## Which channel

The first time, the channel is the one of the version you are running: a nightly build follows nightly, a plain `0.1.0` follows stable. Give `--channel` to switch. The tool remembers the choice in a file called `pelago.channel` next to the executable, so the next `pelago self update` stays on it.

## What it checks

Before anything is replaced, the update:

1. downloads the archive and the release's `SHA256SUMS` file;
2. checks the SHA-256 of the archive against it;
3. checks the Ed25519 signature on `SHA256SUMS` with the release key built into `pelago`;
4. runs the new binary with `--version` to see that it is the version it was meant to be.

If any step fails, nothing is changed. The signature check is done by `pelago` itself, so unlike the install scripts it does not need OpenSSL. `--allow-unsigned` skips only the signature, never the SHA-256.

## How it replaces itself

On Linux and macOS the new executable is written next to the old one and moved over it. On Windows a running program cannot be overwritten but can be renamed, so the old `pelago.exe` becomes `pelago.exe.old` and is removed the next time `pelago self update` runs.

The update uses the `curl` and `tar` programs that come with Windows 10 and later, macOS and Linux. There is no background checking: `pelago` never contacts the network unless you ask it to.

If `pelagoc` is in the same folder as `pelago`, the update replaces it too. It does not add it where it was not installed.

## Output

```text
pelago 0.2.0-nightly.20261216+a1b2c3d on x86_64-linux, channel nightly
checksum ok, signature ok
updated to 0.2.0-nightly.20261217+1d95ba5
```

When nothing newer exists, it prints `already up to date` and the version.
