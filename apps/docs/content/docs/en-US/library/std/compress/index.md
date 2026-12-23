---
title: Compression
description: "Reading gzip, zlib and DEFLATE, written in Pelago."
---

These modules decompress data. They are written in Pelago, with no C library, so they behave the same on every system. Compressing is not built yet.

| Module | Purpose |
| --- | --- |
| [`std.compress.gzip`](./gzip.md) | `.gz` files and HTTP `gzip`. |
| [`std.compress.zlib`](./zlib.md) | The zlib wrapper, also what HTTP calls `deflate`. |
| [`std.compress.flate`](./flate.md) | Raw DEFLATE, with no wrapper. |

`std.compress` holds what the three share.

## Three ways in

Each format has the same three.

| Way | Use it when |
| --- | --- |
| `decompress(data, maxOutput)` | the whole input is in memory |
| `reader(inner)` | you read a file or a stream piece by piece |
| `decoder()` | your code owns the buffers, as in a protocol or a file format |

`maxOutput` has no default, because a small input can expand about a thousand times.

## Errors

`decompress` and a decoder fail with a `compress_error`: a `kind`, a `message` and the input byte `offset`. The kinds are `badHeader`, `badData`, `badChecksum`, `badLength`, `truncated`, `trailingData`, `needDictionary`, `unsupported` and `tooLarge`.

A reader is an `io.reader`, so it fails with an `io_error`: kind `invalidData` for a damaged stream and `unexpectedEof` for a cut one. `failure()` then gives the `compress_error`. A reader gives no end of input until the checks at the end of the stream have passed.

## Readers

- `limit!(n)` refuses to give more than `n` bytes. There is no limit otherwise.
- The input must end where the compressed stream does. Bytes after it are an error.
- A reader cannot hand back its inner reader yet.
