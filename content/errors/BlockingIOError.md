---
title: BlockingIOError
summary: Raised when a non-blocking operation would have to wait.
parent: OSError
related: [OSError, InterruptedError, async]
status: draft
---
Files and sockets can be put in *non-blocking* mode, where an operation that isn't ready fails immediately instead of waiting. That failure is `BlockingIOError`.

```python
import errno
print(type(OSError(errno.EAGAIN, "Resource temporarily unavailable")).__name__)
```

```output
BlockingIOError
```

It's mostly seen in low-level networking code. `asyncio` handles it for you, which is one reason to use `asyncio` rather than raw non-blocking sockets.
