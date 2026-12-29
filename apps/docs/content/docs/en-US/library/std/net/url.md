---
title: std.url
description: Web addresses.
---

```text
import std.url
```

`url.parse(text)` reads an absolute `http://` or `https://` address into a `url ! url_error`. Spaces, control characters and user names (`http://a@b/`) are refused.

| Field or method | Gives |
| --- | --- |
| `u.scheme`, `u.host`, `u.port`, `u.path`, `u.query` | The parts. `port` is 0 when none was written. |
| `u.portOrDefault()` | The written port, else 80 or 443. |
| `u.target()`, `u.authority()` | What a request line and a `host` header carry. |
| `u.pathSegments()` | The decoded segments, `[string] ! url_error`. A segment hiding `/` or `..` is an error. |
| `u.queryPairs()` | The decoded names and values. |
| `u.join(reference)` | The reference resolved against this address. |
| `url.encodeSegment(text)`, `url.encodeQuery(pairs)` | Escaped text. |

```pelago
import std.url

fn show() -> void ! url.url_error {
    const u = url.parse("http://example.com:8080/a/b?x=1+2")?
    print(u.host, u.portOrDefault(), u.pathSegments()?, u.queryPairs()?)
    print(u.join("c")?)
}

fn main() {
    switch show() {
        case ok(_): {}
        case err(e): print(e)
    }
}
```
