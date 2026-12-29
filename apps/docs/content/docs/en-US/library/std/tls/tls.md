---
title: std.tls
description: TLS 1.3 and 1.2 client and server.
---

```text
import std.tls
```

**Experimental.** No cryptography reviewer outside the project has read this module yet.

`tls.client(socket, name)` speaks TLS over a connected `tcp.stream`, checks that the server's certificate leads to a root this computer trusts and is for `name`, and gives an `io.reader` and `io.writer`. `clientWith` takes your own roots and ALPN protocols.

```pelago frag
import std.io
import std.net.dns
import std.tls

fn main() -> void ! error {
    var socket = dns.connect("example.com", 443)?
    var c = tls.client(socket!!, "example.com")?
    io.writeAll(c!, "GET / HTTP/1.0\r\nHost: example.com\r\n\r\n".bytes().toList())?
    const answer = io.readToEnd(c!)?
    print(answer.len() > 0)
}
```

A server loads its certificate chain and key from PEM and answers each accepted socket, inside the task that serves it:

```pelago frag
import std.fs
import std.io
import std.net.ip
import std.net.tcp
import std.tls

fn answer(sink socket: tcp.stream) -> void ! error {
    const id = tls.identity.fromPem(fs.readText("cert.pem")?, fs.readText("key.pem")?)?
    var c = tls.serve(socket!!, tls.server_config { identity: id, alpn: ["http/1.1"] })?
    io.writeText(c!, "hello\n")?
    c.finish!()?
}

fn main() -> void ! error {
    var listener = tcp.listen(ip.endpoint { address: ip.any(), port: 8443 })?
    answer(listener.accept!()?)?
}
```

`finish!()` says that nothing was cut off. A connection that ends without it gives an `unexpectedEof` error, and `lastError()` holds the detail of a protocol failure. A deadline set on the socket covers the handshake.

`readable!()` waits until a read would not wait, under the same deadline. `isIdle!()` says whether an idle connection is still fit to use: false once the other side has closed it or sent something unasked.

There is no switch that turns certificate checking off. For a test server or a private authority, trust its certificate: `x509.roots.only(certificate)`, or `roots.addPem!(text)`.

## Without a socket

`tls.engine` is the protocol as a plain value. `engine.client` and `engine.server` take the entropy and the time; you pass it the bytes that arrive with `received!`, send what `takeOutgoing!` gives, and use `write!` and `read!`.

## What is there, and what is not

TLS 1.3, and TLS 1.2 for peers that need it, with ChaCha20-Poly1305 or AES-GCM. The key exchange is the post-quantum hybrid X25519MLKEM768 (TLS 1.3), X25519 or P-256. Signatures are Ed25519, ECDSA and RSA-PSS, plus PKCS#1 v1.5 in TLS 1.2. SNI and ALPN work in both versions. Server keys may be Ed25519, P-256 or RSA.

In TLS 1.2 only the ECDHE suites with authenticated encryption are spoken, the extended master secret is required and renegotiation is refused.

Not yet: client certificates and session resumption. **Revocation is not checked.**
