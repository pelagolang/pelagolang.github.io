---
title: Comments
description: "The four comment forms: line, block, documentation line and documentation block."
---

| Form | Meaning |
| --- | --- |
| `/// text` | Line comment. |
| `///* ... *///` | Block comment. Blocks nest. |
| `//~ text` | Documentation comment for the next item. |
| `//~* ... *~//` | Documentation block. |

`//` and `/* */` are not comments; the lexer reports an error that names the right form.

## Related

[Comments in the guide](../../guide/comments.md), [Lexical structure](./index.md)
