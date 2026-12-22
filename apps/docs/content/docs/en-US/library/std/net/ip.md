---
title: std.net.ip
description: IP addresses, endpoints and CIDR networks.
---

```text
import std.net.ip
```

| Type | Holds |
| --- | --- |
| `ip.address` | `.v4(uint32)` or `.v6(uint64, uint64)` |
| `ip.endpoint` | `address` and `port: uint16` |
| `ip.network` | `base` and `prefix`, such as `10.0.0.0/8` |

| Function | Result | Notes |
| --- | --- | --- |
| `ip.v4(a, b, c, d)` | `address` | |
| `ip.localhost()`, `ip.localhost6()` | `address` | `127.0.0.1` and `::1`. |
| `ip.any()`, `ip.any6()` | `address` | Every interface, when listening. |
| `ip.parse(text)` | `address?` | IPv4 with exactly four parts and no leading zeros; IPv6 as in RFC 4291. |
| `ip.parseEndpoint(text)` | `endpoint?` | `1.2.3.4:80` or `[::1]:80`. |
| `ip.parseNetwork(text)` | `network?` | `address/prefix`; bits after the prefix are cleared. |

| Method | Result | Notes |
| --- | --- | --- |
| `a.isLoopback()`, `a.isPrivate()`, `a.isLinkLocal()`, `a.isMulticast()`, `a.isUnspecified()` | `bool` | IPv4-mapped addresses are judged as IPv4. |
| `a.unmapped()` | `address` | `::ffff:a.b.c.d` as IPv4. |
| `a.masked(prefix)` | `address` | |
| `a.bits()` | `int` | 32 or 128. |
| `net.contains(a)` | `bool` | |

Addresses print in the usual forms (RFC 5952 for IPv6). A zone such as `%eth0` is not part of an address.

```pelago
import std.net.ip

fn main() {
    print(ip.v4(192, 168, 1, 20).isPrivate())
    print(ip.parseEndpoint("[2001:db8::1]:443"))
}
```

```text
true
some([2001:db8::1]:443)
```
