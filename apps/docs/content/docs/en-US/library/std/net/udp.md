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
| `s.receiveFrom!(buf[..]!)` | `datagram ! io_error` | The next datagram, from anyone. |
| `s.connect!(endpoint)` | `void ! io_error` | Takes one peer; nothing is sent by this. |
| `s.send!(data)` | `int ! io_error` | One datagram to the connected peer. |
| `s.receive!(buf[..]!)` | `datagram ! io_error` | The next datagram from the connected peer. |
| `s.broadcast!(on)` | `void ! io_error` | Lets the socket send to a broadcast address. |
| `s.local()` | `ip.endpoint ! io_error` | |
| `s.deadline!(instant?)` | | Every later send and receive gives up then with `timedOut`; `none` takes it away. |

A `datagram` has `len` (the bytes now in the buffer), `from` (the sender) and `truncated`, which is true when it was longer than the buffer and the rest was dropped. On a connected socket, a peer port that nobody listens on can be reported as an error by a later call.

```pelago
import std.net.ip
import std.net.udp

fn ping() -> void ! io_error {
    var a = udp.bind(ip.endpoint { address: ip.localhost(), port: 0 })?
    var b = udp.bind(ip.endpoint { address: ip.localhost(), port: 0 })?
    a.sendTo!("ping".bytes().toList(), b.local()?)?
    var got: [byte; 1500] = [0; 1500]
    const packet = b.receiveFrom!(got[..]!)?
    print(packet.len)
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
