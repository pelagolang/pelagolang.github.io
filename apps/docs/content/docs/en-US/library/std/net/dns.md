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
| `dns.connect(name, port)` | `tcp.stream ! io_error` | Tries each address in turn. |

A name with no address is a `notFound` error.

On Linux and macOS the lookup is done by Pelago itself: `/etc/hosts`, then the servers in `/etc/resolv.conf` with its `search` list and `ndots`, over UDP, and over TCP when an answer is cut short. Name services that only the C library knows about (mDNS, per-domain resolver settings on macOS) are not asked. On Windows the system's resolver answers.
