---
title: InterruptedError
summary: Raised when a system call is interrupted by a signal. Python retries automatically, so it's rare.
parent: OSError
related: [OSError, KeyboardInterrupt]
status: draft
---
A signal arriving in the middle of a slow system call (like reading from a pipe) used to cut it short with `InterruptedError`. Since Python 3.5, most calls are simply retried, so you'll almost never see it.

```python
import errno
print(type(OSError(errno.EINTR, "Interrupted system call")).__name__)
```

```output
InterruptedError
```

Don't confuse it with [[KeyboardInterrupt]], which is what Ctrl+C raises.
