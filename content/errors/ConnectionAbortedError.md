---
title: ConnectionAbortedError
summary: Raised when a connection attempt is aborted by the other side, or by your own machine.
parent: ConnectionError
related: [ConnectionError, ConnectionResetError]
status: draft
---
Similar to [[ConnectionResetError]], but the connection was cancelled, often by your own operating system or a firewall, rather than reset by the peer. It's far more common on Windows.

```python
import errno
print(type(OSError(errno.ECONNABORTED, "Software caused connection abort")).__name__)
```

```output
ConnectionAbortedError
```
