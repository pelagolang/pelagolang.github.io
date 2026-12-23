---
title: std.net.dns
description: Look up host names.
---

```text
import std.net.dns
```

| Function | Result | Notes |
| --- | --- | --- |
| `dns.lookup(name)` | `[ip.address] ! io_error` | IPv4 first. An address written as text is its own answer. |
| `dns.lookupAt(name, server)` | `[ip.address] ! io_error` | Asks one DNS server; no hosts file, no search list. |
| `dns.connect(name, port)` | `tcp.stream ! io_error` | Tries each address in turn, for at most 30 seconds. |
| `dns.connectBy(name, port, instant)` | `tcp.stream ! io_error` | Gives up at that point in time. |
| `dns.flush()` | | Forgets every kept answer. |

A name with no address is a `notFound` error.

On Linux and macOS the lookup is done by Pelago itself: `/etc/hosts`, then the servers in `/etc/resolv.conf` with its `search` list and `ndots`, `timeout` and `attempts` (5 seconds and 2 unless set), over UDP, and over TCP when an answer does not fit. IPv4 and IPv6 addresses are asked for at the same time. Answers are kept for as long as their records allow, at most 5 minutes. A name ending in `.local` is asked on the local network by multicast (mDNS). Name services that only the C library knows about, such as per-domain resolver settings, are not asked.

On Windows the system's resolver answers.
