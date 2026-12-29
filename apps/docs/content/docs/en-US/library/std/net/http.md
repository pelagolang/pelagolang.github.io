---
title: std.http
description: An HTTP/1.1 client and server.
---

```text
import std.http
```

HTTP/1.1 over TCP, or over TLS 1.3 for `https`. Like the rest of `std.net`, it works in native programs, not in the interpreter.

## Server

`http.listen(endpoint)` gives a `server`. `serve!(handler, count)` takes connections, one task each; with `count` above 0 it returns after that many connections, else it runs until accepting fails. The handler gets one `exchange` per request.

| Member of `exchange` | What it is |
| --- | --- |
| `x.method`, `x.path`, `x.query`, `x.headers` | The request. |
| `x.pathSegments()`, `x.queryPairs()` | The decoded path and query. |
| `x.readAll!()` | The whole request body, at most 1 MiB by default. |
| `x.read!(buf!)` | The next part of the body; 0 at the end. |
| `x.response` | Headers to send with the response. |
| `x.text!(status, body)`, `x.send!(status, contentType, bytes)` | A whole response. |
| `x.start!(status, contentType)`, then writes, then `x.finish!()` | A response sent in pieces. `exchange` is an `io.writer`. |

A handler that sends nothing gives an empty `200`. One that fails before sending gives `500`; one that fails after starting a response cuts the connection.

```pelago frag
import std.http
import std.net.ip

fn route(inout x: http.exchange) -> void ! error {
    const parts = x.pathSegments()
    if parts.len() == 0 {
        x.text!(200, "hello")?
    } else {
        x.text!(404, "not found")?
    }
}

fn serve() -> void ! http.http_error {
    var server = http.listen(ip.endpoint { address: ip.localhost(), port: 8080 })?
    server.serve!(route, 0)?
}

fn main() {
    switch serve() {
        case ok(_): {}
        case err(e): print(e)
    }
}
```

## Client

`http.newClient()` keeps connections and reuses them. `get`, `head`, `post(address, contentType, bytes)` and `send(method, address, headers, bytes)` give a `response ! http_error` with `status`, `headers`, `body`, `url` and `text()`. A status such as 404 is a response, not an error.

Redirects are followed, up to 10; `authorization`, `cookie` and `proxy-authorization` are dropped when the server changes. Set `maxRedirects` to 0 to get the redirect itself. A client holds at most 64 connections to one host (`maxPerHost`); further requests wait. Change the limits with `http.clientDefaults()` and `http.clientWith(options)`.

```pelago frag
import std.http

fn fetch() -> void ! http.http_error {
    const c = http.newClient()
    const r = c.get("http://127.0.0.1:8080/")?
    print(r.status, r.text()?)
}

fn main() {
    switch fetch() {
        case ok(_): {}
        case err(e): print(e)
    }
}
```

## HTTPS

The client speaks TLS for any `https://` address, and checks the server's certificate and name against the roots the computer trusts. `http.clientTrusting(options, roots)` trusts your own `x509.roots` instead, for a private certificate authority. A handshake that fails gives an error of kind `badCertificate`.

To serve HTTPS, use `http.listenTls(at, certificates, key)` in place of `listen`. Both texts are PEM, with the leaf certificate first. A bad certificate or key is refused at once. `listenTlsWith` also takes server options.

```pelago frag
import std.http
import std.net.ip

fn hello(inout x: http.exchange) -> void ! error {
    x.text!(200, "hello")?
}

fn serve(certificates: str, key: str) -> void ! http.http_error {
    const at = ip.endpoint { address: ip.localhost(), port: 8443 }
    var server = http.listenTls(at, certificates, key)?
    server.serve!(hello, 0)?
}
```

There are no client certificates and no ALPN yet.

## Limits and safety

Messages are read strictly: a bare CR or LF, two body lengths, or a length together with `transfer-encoding` is refused. A request head may be 64 KiB with 100 fields. A server waits 10 s for a head and 60 s between requests.
