---
title: ConnectionResetError
summary: Raised when the other side abruptly closes a connection.
parent: ConnectionError
related: [ConnectionError, BrokenPipeError]
status: draft
---
The connection was working, then the other end slammed it shut (a "reset"), maybe because the server crashed, restarted, or decided the client was misbehaving.

```python
import errno
err = OSError(errno.ECONNRESET, "Connection reset by peer")
print(type(err).__name__, "-", err)
```

```output
ConnectionResetError - [Errno 104] Connection reset by peer
```

Network code typically handles it by reconnecting and retrying.
