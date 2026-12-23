---
title: std.compress.flate
description: Reading raw DEFLATE, and how decoders work.
---

```text
import std.compress.flate
```

Raw DEFLATE (RFC 1951) has no header and no checksum, so damage can go unnoticed. Prefer [gzip](./gzip.md) or [zlib](./zlib.md) when you choose the format.

## A decoder

A decoder does no I/O. You give `advance!` some input and some room, and it says how many bytes it consumed and produced, and why it stopped: `needInput`, `needOutput` or `done`. `end()` says that no more input is coming, and fails if the stream is cut.

```pelago
import std.compress.flate
import { compress_error, status } = std.compress

fn run() -> void ! compress_error {
    const input: [byte] = [203, 72, 205, 201, 201, 7, 0]
    var d = flate.decoder()
    var out: [byte; 2] = [0; 2]
    var at = 0
    while true {
        const p = d.advance!(input[at..], out[..]!)?
        at += p.consumed
        for i of 0..p.produced { print(out[i]) }
        if p.status == status.done { break }
        if p.status == status.needInput && at == input.len() { d.end()? }
    }
}

fn main() {
    print(run() is ok(_))
}
```

```text
104
101
108
108
111
true
```

`reset!()` starts another stream with the same decoder. After an error a decoder repeats it until reset. The gzip and zlib decoders work the same way.
