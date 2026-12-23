---
title: Compression
description: "gzip, zlib, DEFLATE, Zstandard, LZ4 and Brotli, written in Pelago."
---

These modules compress and decompress data. They are written in Pelago, with no C library, so they behave the same on every system.

| Module | Purpose |
| --- | --- |
| [`std.compress.gzip`](./gzip.md) | `.gz` files and HTTP `gzip`. |
| [`std.compress.zlib`](./zlib.md) | The zlib wrapper, also what HTTP calls `deflate`. |
| [`std.compress.flate`](./flate.md) | Raw DEFLATE, with no wrapper. |
| [`std.compress.zstd`](./zstd.md) | Zstandard, decompression only. |
| [`std.compress.lz4`](./lz4.md) | LZ4 frames and blocks. |
| [`std.compress.brotli`](./brotli.md) | Brotli, decompression only. |

`std.compress` holds what they share.

## Three ways in

Each format has the same three.

| Way | Use it when |
| --- | --- |
| `decompress(data, maxOutput)` | the whole input is in memory |
| `reader(inner)` | you read a file or a stream piece by piece |
| `decoder()` | your code owns the buffers, as in a protocol or a file format |

`maxOutput` has no default, because a small input can expand about a thousand times.

## Compressing

Zstandard cannot be written yet.

| Way | Use it when |
| --- | --- |
| `compress(data, level)` | the whole input is in memory |
| `writer(inner, level)` | you write a file or a stream piece by piece |
| `encoder(level)` | your code owns the buffers |

The levels of `std.compress.level` are `store` (no compression), `fast`, `balanced` and `best`. A higher one takes more time and usually gives a smaller result.

## Writers

A writer is an `io.writer`. Call `finish!!()` at the end: it writes the end of the stream, flushes and gives back the inner writer. A writer dropped without it leaves a stream that is cut short.

`flush!()` makes everything written so far readable on the other side, as a protocol needs between messages. Flushing often makes the output larger.

## Encoders

An encoder does no I/O. `advance!(input, room!, mode)` returns how many bytes it consumed and produced, and a `status`. The `mode` is a `flush`: `more` while input is still coming, `sync` to make what was given so far readable, and `finish` to end the stream. Call it until the status is `done` to finish. `reset!()` starts another stream.

## Errors

`decompress` and a decoder fail with a `compress_error`: a `kind`, a `message` and the input byte `offset`. The kinds are `badHeader`, `badData`, `badChecksum`, `badLength`, `truncated`, `trailingData`, `needDictionary`, `unsupported` and `tooLarge`.

A reader is an `io.reader`, so it fails with an `io_error`: kind `invalidData` for a damaged stream and `unexpectedEof` for a cut one. `failure()` then gives the `compress_error`. A reader gives no end of input until the checks at the end of the stream have passed.

## Readers

- `limit!(n)` refuses to give more than `n` bytes. There is no limit otherwise.
- The input must end where the compressed stream does. Bytes after it are an error.
- `finish!!()` gives back the inner reader. Bytes it had read ahead of the end of the stream are lost.
