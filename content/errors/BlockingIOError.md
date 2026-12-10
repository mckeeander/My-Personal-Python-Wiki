---
title: BlockingIOError
summary: Raised when a non-blocking operation would have to wait.
parent: OSError
related: [OSError, InterruptedError, async]
status: draft
---
Files and sockets can be put in *non-blocking* mode. In this mode, an operation that isn't ready fails right away instead of waiting. That failure is `BlockingIOError`.

```python
import errno
print(type(OSError(errno.EAGAIN, "Resource temporarily unavailable")).__name__)
```

```output
BlockingIOError
```

You'll mostly see it in low-level networking code. `asyncio` handles it for you, which is one reason to use `asyncio` instead of raw non-blocking sockets.
