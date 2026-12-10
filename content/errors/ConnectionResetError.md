---
title: ConnectionResetError
summary: Raised when the other side abruptly closes a connection.
parent: ConnectionError
related: [ConnectionError, BrokenPipeError]
status: draft
---
The connection was working, then the other end suddenly closed it (a "reset"). Maybe the server crashed or restarted, or it decided the client was misbehaving.

```python
import errno
err = OSError(errno.ECONNRESET, "Connection reset by peer")
print(type(err).__name__, "-", err)
```

```output
ConnectionResetError - [Errno 104] Connection reset by peer
```

Network code usually handles it by reconnecting and trying again.
