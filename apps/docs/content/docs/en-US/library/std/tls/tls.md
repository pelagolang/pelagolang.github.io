---
title: std.tls
description: TLS 1.3 and 1.2 client and server.
---

```text
import std.tls
```

**Unaudited and experimental. Do not use it in production.** No cryptography reviewer outside the project has read this module.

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

## Client certificates

A server that sets `clientRoots` refuses every client whose certificate does not lead to one of them, and `peerCertificate` says who connected. A client answers with `identity`.

```pelago frag
import std.tls
import std.x509

fn configs(id: tls.identity, clientId: tls.identity, roots: x509.roots, privateRoots: x509.roots) {
    const server = tls.server_config { identity: copy id, alpn: [], clientRoots: copy privateRoots }
    const client = tls.client_config { roots: copy roots, alpn: [], identity: copy clientId }
}
```

## Resumption

A server with a `ticketKey` (32 secret random bytes) lets a client come back without the certificates being sent again. The client keeps what `session()` gives, once something has been read, and passes it as `client_config.session` next time. It works under TLS 1.3 and TLS 1.2. A server that asks for client certificates never resumes, and nothing is resumed with Encrypted Client Hello.

```pelago frag
import std.tls
import std.x509

fn next(c: tls.stream, roots: x509.roots) -> tls.client_config =
    tls.client_config { roots: copy roots, alpn: [], session: c.session() }
```

## Early data (0-RTT)

With a resumed session, a client can send `earlyData` together with its hello, before the server has answered. **An attacker can capture those bytes and send them again**, so send only what is harmless to run twice. A server takes early data only when `server_config.earlyData` is set, and hands it out through `takeEarlyData!()`, apart from what `read!` gives.

```pelago frag
import std.time
import std.tls
import std.x509

fn configs(id: tls.identity, key: [byte], startedAt: int, roots: x509.roots, kept: tls.session) {
    const server = tls.server_config { identity: copy id, alpn: [], ticketKey: copy key, earlyData: tls.earlyData(16384, time.fromUnix(startedAt)) }
    const client = tls.client_config { roots: copy roots, alpn: [], session: copy kept, earlyData: "GET / HTTP/1.1\r\nHost: example.com\r\n\r\n".bytes().toList() }
}
```

Early data is dropped unless `earlyDataAccepted()` is true after the handshake; sending it again is then the program's choice. One `tls.earlyData` value has to serve every connection, and it guards only one process against replays.

## Encrypted Client Hello

Encrypted Client Hello (RFC 9849) hides the server name and the rest of the hello. A server makes a key with `tls.echKey`, sets it in `server_config.echKeys` and publishes `tls.echConfigList` of its keys in the DNS. A client passes that list as `client_config.ech`, and then only TLS 1.3 is offered. When the server does not take it, the error is `echRequired` and `retryConfigs` holds the configurations to try once more.

```pelago frag
import std.csprng
import std.tls

fn published(secretKey: [byte]) -> [byte] ! tls.tls_error {
    const key = tls.echKey(1, "public.example.com", secretKey)?
    ok(tls.echConfigList([key]))
}
```

## Choosing the key exchange

`groups` on either config limits the key exchanges: `x25519mlkem768`, `x25519`, `p256` and `p384`. Empty means all of them, and leaving one out turns it off.

```pelago frag
import std.tls
import std.x509

fn modern(roots: x509.roots) -> tls.client_config =
    tls.client_config { roots: copy roots, alpn: [], groups: [.x25519mlkem768, .x25519, .p384] }
```

## Old TLS 1.2 peers

ECDHE with AES-CBC is offered to TLS 1.2 peers, after every AEAD suite, with encrypt-then-MAC when both sides have it. Finite-field Diffie-Hellman (DHE) and RSA key exchange are **off** unless `finiteFieldExchange` or `rsaKeyExchange` is set. RFC 10015 forbids both, and RSA key exchange has no forward secrecy.

```pelago frag
import std.tls
import std.x509

fn old(roots: x509.roots) -> tls.client_config =
    tls.client_config { roots: copy roots, alpn: [], finiteFieldExchange: true, rsaKeyExchange: true }
```

A peer without the extended master secret is accepted, without resumption or exporters for that connection.

## Key log and exporters

`logKeys` on a config keeps the connection's secrets, and `keyLog()` gives them in the `SSLKEYLOGFILE` form Wireshark reads. Use it for debugging only. `exportKey(label, context, length)` gives bytes that only the two ends of the connection can compute.

## Several names on one server

`server_config.more` holds further identities. The one whose certificate is for the name the client asks for is used, and `identity` when none is.

## OCSP stapling

`identity.staple!(response)` attaches an OCSP response to send to clients that ask. Fetching it, and a fresh one before it goes stale, is the program's job. A client refuses a stapled response that says the certificate is revoked, is out of date or is not signed by the issuer.

## What is there, and what is not

TLS 1.3, and TLS 1.2 for peers that need it, with ChaCha20-Poly1305 or AES-GCM, and AES-CBC in TLS 1.2 only. The key exchange is the post-quantum hybrid X25519MLKEM768 (TLS 1.3), X25519, P-256 or P-384. Signatures are Ed25519, ECDSA and RSA-PSS, plus PKCS#1 v1.5 in TLS 1.2. SNI and ALPN work in both versions. Server keys may be Ed25519, P-256 or RSA.

Renegotiation is refused. **SSL 3, TLS 1.0 and TLS 1.1 are not supported**, so a peer that speaks nothing newer cannot be reached. RC4, 3DES, NULL and export suites are not there at all. Everything on this page is unaudited and experimental.

Revocation is checked only against the lists added to the roots and what a server staples. **Nothing is fetched.**
