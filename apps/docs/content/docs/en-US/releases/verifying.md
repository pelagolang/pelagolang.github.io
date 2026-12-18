---
title: Verifying a download
description: Check a release with its checksum and signature, and what to expect from Windows and macOS.
---

Every release has a `SHA256SUMS` file that lists the SHA-256 of each archive and installer, and a `SHA256SUMS.sig` file: an Ed25519 signature over `SHA256SUMS`. On the `nightly` release the two are named `SHA256SUMS-<version>` and `SHA256SUMS-<version>.sig`, because it holds many builds.

The install scripts and `pelago self update` do both checks for you. This page is for checking by hand.

## 1. The checksum

Put the file and `SHA256SUMS` in one folder.

Linux and macOS:

```sh
grep "  pelago-0.1.0-x86_64-linux.tar.gz\$" SHA256SUMS | sha256sum -c      # Linux
grep "  pelago-0.1.0-aarch64-macos.tar.gz\$" SHA256SUMS | shasum -a 256 -c  # macOS
```

PowerShell:

```powershell
(Get-FileHash pelago-0.1.0-x86_64-windows.zip -Algorithm SHA256).Hash
Select-String 'pelago-0.1.0-x86_64-windows.zip' SHA256SUMS
```

The two hashes must be the same (PowerShell prints capitals, the file has lower case).

## 2. The signature

The release key is this public key. It is also in the repository as `docs/release/pelago-release.pub`.

```text
-----BEGIN PUBLIC KEY-----
MCowBQYDK2VwAyEAZQly4/VA1yqhmSBaaxjG6i/t48crC3Ed9QfFYPFbXQE=
-----END PUBLIC KEY-----
```

Save it as `pelago-release.pub`, then check the signature with OpenSSL 3:

```sh
openssl pkeyutl -verify -rawin -pubin -inkey pelago-release.pub -in SHA256SUMS -sigfile SHA256SUMS.sig
```

It prints `Signature Verified Successfully`. On Windows, Git for Windows has a suitable OpenSSL at `usr\bin\openssl.exe` inside its folder. On macOS, use a Homebrew one (`$(brew --prefix openssl)/bin/openssl`): the system `openssl` cannot check this kind of signature.

If the signature is valid, the checksum file is the one the project published, so a matching checksum means the file is the one it published.

## Windows

The Windows executables and the `.msi` are **not Authenticode-signed**. The signature above is the way to check them. Expect these:

- A file downloaded in a browser carries a mark that makes SmartScreen show "Windows protected your PC". Choose *More info*, then *Run anyway*, once you have checked the checksum.
- A file fetched by `install.ps1` or `pelago self update` carries no such mark, so there is no prompt. The script has already checked it.
- The `.msi` shows "Unknown publisher" for the same reason.

## macOS

The `.pkg` and the binaries are not signed with an Apple developer certificate and are not notarised. Opening a downloaded `.pkg` is blocked at first with a message that Apple cannot check it. Either right-click it and choose *Open*, or open *System Settings, Privacy & Security* and choose *Open Anyway*. Files fetched by `install.sh` or `pelago self update` carry no quarantine mark and open without a prompt.

## Linux

The `.deb` and `.rpm` packages are not signed individually. They are covered by the signature on `SHA256SUMS`, which is the check to make.

## If the key changes

The release key may change one day. A release signed by the old key will say so and name the new one; `pelago self update --allow-unsigned` is there for a change that goes wrong, and still checks the SHA-256.
