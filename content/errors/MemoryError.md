---
title: MemoryError
summary: Raised when Python runs out of memory for an operation.
parent: Exception
related: [generator, lazy, range]
status: draft
---
When the computer can't give Python enough memory for something, Python raises `MemoryError`. Asking for something very large triggers it right away:

```python nobrowser
try:
    huge = [0] * (10 ** 15)
except MemoryError:
    print("not enough memory")
```

```output
not enough memory
```

Usually it's caused by loading too much at once, like reading a whole huge file with `read()` or building a giant list. The fix is to work *lazily*: loop over the file line by line, use generators instead of lists, or process the data in chunks.

Often the operating system kills a program that uses too much memory before Python can raise this. So you might only see the program stop.
