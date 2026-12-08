---
title: MemoryError
summary: Raised when Python runs out of memory for an operation.
parent: Exception
related: [generator, lazy, range]
status: draft
---
When the computer can't provide enough memory for something, Python raises `MemoryError`. Asking for something absurdly big triggers it straight away:

```python nobrowser
try:
    huge = [0] * (10 ** 15)
except MemoryError:
    print("not enough memory")
```

```output
not enough memory
```

In practice the usual cause is loading too much at once, such as a whole huge file with `read()`, or building a giant list. The fix is to work *lazily*: loop over the file line by line, use generators instead of lists, or process data in chunks.

Often the operating system kills a memory-hungry program before Python can raise this, so you may just see the program die.
