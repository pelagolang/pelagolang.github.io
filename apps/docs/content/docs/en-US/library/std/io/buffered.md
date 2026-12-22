---
title: Buffered readers and writers
description: "buf_reader and buf_writer: lines and small reads and writes without a system call each."
---

```text
import std.io
```

These wrap another reader or writer and take it over (`sink`).

## buf_reader

`io.buf_reader<R>` keeps a buffer (8192 bytes unless told otherwise) in front of any `reader`, so line and small reads cost one system call per few thousand bytes. `io.bufReaderWith(sink inner, capacity)` picks the size (at least 16).

| Method | Result | Notes |
| --- | --- | --- |
| `readLine!()` | `string? ! io_error` | The next line without `\n` or `\r\n`; `none` at the end. A last line with no ending counts. |
| `readLineInto!(out!)` | `bool ! io_error` | Reads a line into `out` (emptied first); `false` at the end. Reusing one string allocates nothing per line. |
| `readLines!()` | `[string] ! io_error` | Every line that is left. |
| `readUntil!(delim)` | `[byte]? ! io_error` | Up to and including `delim`, or what is left; `none` when nothing is left. |
| `peek!()` | `byte? ! io_error` | The next byte without taking it. |

A `buf_reader` is itself a `reader`. Lines are checked to be UTF-8 (`invalidUtf8`).

## buf_writer

`io.buf_writer<W>` gathers small writes and writes them in one piece. `io.bufWriterWith(sink inner, capacity)` picks the size. `writeText!(text)` is the fast path for text; `write` and `flush` are the `writer` methods.

Call `flush` where a failure must be handled. The buffer is also written when the value goes out of scope, but a failure there stops the program, because it cannot be reported from that place.

```pelago
import std.fs
import std.io

fn main() -> void ! io_error {
    {
        var out = io.buf_writer(fs.create("buffered-demo.txt")?)
        for i of 0..3 {
            out.writeText!("line #i\n")?
        }
        out.flush!()?
    }
    var input = io.buf_reader(fs.open("buffered-demo.txt")?)
    var line = ""
    while input.readLineInto!(line!)? {
        print(line)
    }
    fs.removeFile("buffered-demo.txt")?
}
```

```text
line 0
line 1
line 2
```

## line_writer

`io.lineWriter(sink inner)` is a `buf_writer` that also passes the bytes on each time a line ends, for output a person or another program follows as it comes. It is a `writer`, and `flush` pushes out an unfinished line.

```pelago
import std.fs
import std.io

fn main() -> void ! io_error {
    var log = io.lineWriter(fs.create("log-demo.txt")?)
    io.writeText(log!, "started\nwork")?
    print(fs.readText("log-demo.txt")?)
    log.flush!()?
    fs.removeFile("log-demo.txt")?
}
```

```text
started

```

