---
title: ConnectionAbortedError
summary: Raised when a connection attempt is aborted by the other side, or by your own machine.
parent: ConnectionError
related: [ConnectionError, ConnectionResetError]
status: draft
---
It's similar to [[ConnectionResetError]], but here the connection was cancelled instead of reset by the other side. Often your own operating system or a firewall cancelled it. It's much more common on Windows.

```python
import errno
print(type(OSError(errno.ECONNABORTED, "Software caused connection abort")).__name__)
```

```output
ConnectionAbortedError
```
