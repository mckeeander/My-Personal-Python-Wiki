---
title: ConnectionError
summary: The base class for network connection problems: refused, reset, aborted or a broken pipe.
parent: OSError
related: [ConnectionRefusedError, ConnectionResetError, TimeoutError]
status: draft
---
`ConnectionError` groups the four ways a connection can fail. Catching it handles all of them at once.

```python
import errno
for code in [errno.ECONNREFUSED, errno.ECONNRESET, errno.ECONNABORTED, errno.EPIPE]:
    err = OSError(code, "x")
    print(type(err).__name__, isinstance(err, ConnectionError))
```

```output
ConnectionRefusedError True
ConnectionResetError True
ConnectionAbortedError True
BrokenPipeError True
```

Note that [[TimeoutError]] is *not* a `ConnectionError`; catch both if you want every network failure. Libraries like `requests` wrap these in their own exception types.
