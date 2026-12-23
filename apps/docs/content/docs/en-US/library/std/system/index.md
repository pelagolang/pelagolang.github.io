---
title: System
description: "The process and its surroundings."
---

The process and its surroundings.

| Module | Purpose |
| --- | --- |
| [`std.os`](./os.md) | The process: arguments, exit status, process id and host name. |
| [`std.os.linux`, `std.os.macos`, `std.os.windows`](./os-raw.md) | Raw system calls and a few functions of Windows itself. |
| [`std.env`](./env.md) | Environment variables, the current directory and the standard directories. |
| [`std.process`](./process.md) | Running other programs: their input, output and how they ended. |
| [`std.signal`](./signal.md) | Being told of Ctrl-C and other signals, and sending them. |
| [`std.ffi`](./ffi.md) | Calling C: type names, C strings, memory by address and `errno`. |
| [`std.ffi.library`](./ffi-library.md) | Loading a shared library while the program runs. |
