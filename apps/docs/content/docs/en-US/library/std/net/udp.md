---
title: std.net.udp
description: Datagram sockets.
---

```text
import std.net.udp
```

`udp.bind(endpoint)` gives a `socket ! io_error`. A datagram may be lost, repeated or arrive out of order.

| Method | Result | Notes |
| --- | --- | --- |
| `s.sendTo!(data, endpoint)` | `int ! io_error` | One datagram. |
| `s.receiveFrom!(buf[..]!)` | `(int, ip.endpoint) ! io_error` | The length and the sender. What does not fit is dropped. |
| `s.local()` | `ip.endpoint ! io_error` | |
| `s.deadline!(instant?)` | | Every later send and receive gives up then with `timedOut`; `none` takes it away. |

```pelago
import std.net.ip
import std.net.udp

fn ping() -> void ! io_error {
    var a = udp.bind(ip.endpoint { address: ip.localhost(), port: 0 })?
    var b = udp.bind(ip.endpoint { address: ip.localhost(), port: 0 })?
    a.sendTo!("ping".bytes().toList(), b.local()?)?
    var got: [byte; 1500] = [0; 1500]
    const (n, from) = b.receiveFrom!(got[..]!)?
    print(n)
}

fn main() {
    switch ping() {
        case ok(_): {}
        case err(e): print(e)
    }
}
```

```text
4
```
