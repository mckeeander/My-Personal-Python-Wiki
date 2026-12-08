---
title: ConnectionRefusedError
summary: Raised when nothing is listening at the address you tried to connect to.
parent: ConnectionError
related: [ConnectionError, TimeoutError]
status: draft
---
The other machine answered, but said no: there's no server running on that port.

```python nobrowser
import socket
s = socket.socket()
s.connect(("127.0.0.1", 1))
```

```output
Traceback (most recent call last):
  File "<string>", line 3, in <module>
ConnectionRefusedError: [Errno 111] Connection refused
```

Usual causes: the server isn't started, it's on a different port, or it's only listening on a different address. If nothing answers at all, you get a [[TimeoutError]] instead.
