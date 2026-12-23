---
title: std.net.tcp
description: TCP listeners and connections.
---

```text
import std.net.tcp
```

| Function | Result | Notes |
| --- | --- | --- |
| `tcp.listen(endpoint)` | `listener ! io_error` | Port 0 lets the system pick one. |
| `tcp.listenWith(endpoint, options)` | `listener ! io_error` | See below. |
| `tcp.connect(endpoint)` | `stream ! io_error` | Waits as long as the system does. |
| `tcp.connectBy(endpoint, instant)` | `stream ! io_error` | Gives up at that point in time with `timedOut`. |

`tcp.listen_options` has `backlog`, `v6Only` (an IPv6 listener takes IPv4 too unless set) and `reusePort` (several listeners share the port; not on Windows).

## Listener

| Method | Notes |
| --- | --- |
| `server.accept!()` | The next connection. |
| `server.local()` | The address it listens on. |
| `server.deadline!(instant?)` | Every later `accept` gives up then; `none` takes it away. |

## Stream

A `stream` is an `io.reader` and an `io.writer`, so `io.readExact`, `io.writeAll` and the buffered wrappers work on it.

| Method | Notes |
| --- | --- |
| `c.local()`, `c.peer()` | The two ends. |
| `c.deadline!(instant?)` | Every later read and write gives up then, however fast the other end trickles bytes. |
| `c.readDeadline!(instant?)`, `c.writeDeadline!(instant?)` | The same, for one direction. |
| `c.writeParts!(parts)` | Writes several byte lists, gathered into as few system calls as possible. |
| `c.finish!()` | Nothing more will be written; the other end reads to the end. |
| `c.readable!()` | Waits for something to read without taking it. |
| `c.isIdle()` | Open, with nothing waiting to be read. |
| `c.nodelay!(on)` | Sends small writes at once. |
| `c.keepAlive!(duration?)` | Probes a quiet connection; `none` stops. |
| `c.split!!()` | A `(read_half, write_half)` pair, so one task reads while another writes. |

The halves have `deadline!`, and `abort!()`, which ends both directions and wakes a task waiting in the other half. The reading half also has `readable!`, the writing half `writeParts!` and `finish!`. The connection closes when both halves are gone.

## Example

```pelago
import std.io
import std.net.ip
import std.net.tcp
import std.time

fn hello() -> void ! io_error {
    var server = tcp.listen(ip.endpoint { address: ip.localhost(), port: 0 })?
    var client = tcp.connect(server.local()?)?
    var peer = server.accept!()?
    peer.deadline!(time.deadline(time.seconds(5))?)
    client.writeParts!(["hel".bytes().toList(), "lo".bytes().toList()])?
    var got: [byte; 5] = [0; 5]
    io.readExact(inout peer, got[..]!)?
    print(got[0])
}

fn main() {
    switch hello() {
        case ok(_): {}
        case err(e): print(e)
    }
}
```

```text
104
```
