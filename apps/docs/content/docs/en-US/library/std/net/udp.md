---
title: std.net.udp
description: Datagram sockets.
---

```text
import std.net.udp
```

`udp.bind(endpoint)` gives a `socket ! io_error`.

| Method | Result | Notes |
| --- | --- | --- |
| `s.sendTo!(data, endpoint)` | `int ! io_error` | One datagram. |
| `s.receiveFrom!(buf[..]!)` | `(int, ip.endpoint) ! io_error` | The length and the sender. What does not fit is dropped. |
| `s.local()` | `ip.endpoint ! io_error` | |
| `s.timeout!(millis)` | | A time limit for each later call; 0 removes it. |
