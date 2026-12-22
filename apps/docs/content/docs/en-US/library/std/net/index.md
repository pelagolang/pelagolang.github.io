---
title: Networking
description: Addresses, TCP, UDP and host names.
---

| Module | Holds |
| --- | --- |
| [`std.net.ip`](ip) | IP addresses, endpoints and networks, as values |
| [`std.net.tcp`](tcp) | `listener` and `stream` |
| [`std.net.udp`](udp) | `socket`, for datagrams |
| [`std.net.dns`](dns) | Host names to addresses |

`std.net.ip` works everywhere. Sockets work in native programs on Linux, macOS and Windows; the interpreter (and so `run --sandbox`) has none, and their calls give an `io_error` there. TLS is not built yet.

Sockets are owned values: one is closed when it goes out of scope. A call that has to wait lets the program's other tasks run.
