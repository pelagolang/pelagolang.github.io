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
| `tcp.connect(endpoint)` | `stream ! io_error` | |
| `tcp.connectWithin(endpoint, millis)` | `stream ! io_error` | Gives up with `timedOut`. |

| Method | Notes |
| --- | --- |
| `server.accept!()` | The next connection. |
| `server.local()`, `c.local()`, `c.peer()` | The endpoints. |
| `c.timeout!(millis)` | A time limit for each later call; 0 removes it. Also on a listener. |
| `c.finish!()` | Nothing more will be written; the other end reads to the end. |

A `stream` is an `io.reader` and an `io.writer`, so `io.readExact`, `io.writeAll` and the buffered wrappers work on it.

```pelago
import std.io
import std.net.ip
import std.net.tcp

fn echo() -> void ! io_error {
    var server = tcp.listen(ip.endpoint { address: ip.localhost(), port: 0 })?
    var client = tcp.connect(server.local()?)?
    var peer = server.accept!()?
    io.writeAll(inout client, "hello".bytes().toList())?
    var got: [byte; 5] = [0; 5]
    io.readExact(inout peer, got[..]!)?
    print(got[0])
}

fn main() {
    switch echo() {
        case ok(_): {}
        case err(e): print(e)
    }
}
```
