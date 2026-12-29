---
title: Networking
description: IP addresses, TCP, UDP, host names, web addresses and HTTP.
---

| Module | Holds |
| --- | --- |
| [`std.net.ip`](ip) | IP addresses, endpoints and networks, as values |
| [`std.net.tcp`](tcp) | `listener` and `stream` |
| [`std.net.udp`](udp) | `socket`, for datagrams |
| [`std.net.dns`](dns) | Host names to addresses |
| [`std.url`](url) | Web addresses |
| [`std.http`](http) | An HTTP/1.1 client and server |

`std.net.ip` only parses, formats and compares, so it works everywhere. Sockets work in native programs on Linux, macOS and Windows. The interpreter has no sockets, so their calls give an `io_error` there; `pelago run` interprets on macOS, so use `pelago run --native` or `pelago build`. TLS 1.3 is in `std.tls`, and `std.http` uses it for `https`.

A socket is closed when its value goes out of scope. A call that has to wait lets the program's other tasks run.

## Errors

Socket calls give an `io_error`. Besides `timedOut` and `notFound`, its `kind` can be `connectionRefused`, `connectionReset`, `addressInUse`, `addressUnavailable`, `hostUnreachable`, `notConnected` or `tooManyOpen`. A call that is waiting when its task is [cancelled](../../../guide/concurrency/cancellation.md) gives `interrupted`.
