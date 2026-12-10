---
title: file object
summary: What open() returns: an object with read(), write() and close() for one file.
aliases: [file objects, file-like object, file-like objects, file handle]
related: [open(), Files]
status: draft
---
A **file object** is what [[open()]] gives you. It has methods like `.read()`, `.readline()`, `.write()` and `.close()`, and looping over it gives one line at a time.

Other things act the same way: `sys.stdin`, network sockets wrapped with `makefile()`, and `io.StringIO`, which is a file object backed by a string. Code written for one works with all of them. These are called **file-like objects**.

```python
import io
f = io.StringIO("one\ntwo\n")
for line in f:
    print(line.strip())
```

```output
one
two
```
