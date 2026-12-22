---
title: Installing
description: Install a prebuilt pelago with a script, an installer or an archive.
---

There are three ways to get a prebuilt `pelago`. They end in the same place: one executable on your `PATH`. To build from source instead, see [Install](../getting-started/install.md).

<Callout title="No stable release yet">
There is no stable release yet: the first one will be `0.1.0`. Until then the stable channel has nothing to install, and the way to get a build is the `nightly` channel. Add `--channel nightly` (`-Channel nightly` in PowerShell) to the script commands below, or take the files from the `nightly` release.
</Callout>

## The install scripts

The scripts pick the right archive for your system, check its SHA-256 and its signature, and install nothing if a check fails.

Linux and macOS:

```sh
curl -fsSL https://pelagolang.github.io/install.sh | sh
curl -fsSL https://pelagolang.github.io/install.sh | sh -s -- --channel nightly
```

Windows (PowerShell):

```powershell
irm https://pelagolang.github.io/install.ps1 | iex
& ([scriptblock]::Create((irm https://pelagolang.github.io/install.ps1))) -Channel nightly
```

| Option (sh / PowerShell) | Effect |
| --- | --- |
| `--channel` / `-Channel` | `stable` (the default), `beta`, `rc` or `nightly`. See [Channels](./channels.md). |
| `--version X.Y.Z` / `-Version X.Y.Z` | An exact release instead of the newest one of a channel. |
| `--dir DIR` / `-Dir DIR` | Where to put `pelago` and `pelagoc`. The default is `~/.pelago/bin`, or `%LOCALAPPDATA%\pelago\bin` on Windows. |
| `--allow-unsigned` / `-AllowUnsigned` | Go on with the SHA-256 check alone when the signature cannot be checked. |
| `-NoPath` | Windows only: do not add the folder to your user `PATH`. |

On Windows the script adds the folder to your user `PATH`; open a new terminal afterwards. On Linux and macOS it prints the `export PATH=...` line to add to your shell profile if the folder is not on your `PATH` yet.

Checking the signature needs OpenSSL 3. Linux distributions have it, and Git for Windows ships one. The `openssl` that macOS provides is too old: install a current one (`brew install openssl`) or pass `--allow-unsigned`. See [Verifying a download](./verifying.md).

The scripts remember the channel next to the binary, so a later [`pelago self update`](./self-update.md) stays on it.

## Installers

Each release also has an installer per system. They are plain, unsigned packages; see [Verifying a download](./verifying.md) for the warnings your system may show. File names are `pelago-<version>-<architecture>-<system>.<extension>`.

| System | File | Install |
| --- | --- | --- |
| Debian, Ubuntu | `.deb` | `sudo dpkg -i pelago-*.deb` |
| Fedora, RHEL, openSUSE | `.rpm` | `sudo rpm -i pelago-*.rpm` |
| macOS | `.pkg` | Open it, or `sudo installer -pkg pelago-*.pkg -target /` |
| Windows | `.msi` | Open it, or `msiexec /i pelago-*.msi /qn` |

- The Linux packages and the macOS package put `pelago` and [`pelagoc`](../tools/pelagoc.md) in `/usr/bin` and `/usr/local/bin`.
- The Windows installer is per user: it needs no administrator prompt, installs to `%LOCALAPPDATA%\Programs\Pelago` and adds that folder to your user `PATH`. Removing it in Settings, Apps removes both.
- To update, install the newer package. A copy installed to a system folder cannot update itself, so use the package for updates there.

## Archives

The archive is the plain download: unpack it and put `pelago` and `pelagoc` (`pelago.exe` and `pelagoc.exe` on Windows) in a folder on your `PATH`.

```sh
tar -xzf pelago-<version>-x86_64-linux.tar.gz
install -m 755 pelago-<version>-x86_64-linux/pelago pelago-<version>-x86_64-linux/pelagoc ~/.local/bin/
```

Each archive holds the two binaries, `LICENSE-MIT`, `LICENSE-APACHE` and `README.md`.

## Check that it works

```sh
pelago --version
pelago run hello.pel
```

On stable the version line is just the number. On any other channel it also shows the commit and its date, so you can tell exactly which build you have: for example `pelago 0.1.0-nightly.20261217+1d95ba5 (1d95ba5 2026-12-17)`. `pelago --version --verbose` adds the channel and the target.
