---
title: InterruptedError
summary: Raised when a signal interrupts a system call. Python retries for you, so it's rare.
parent: OSError
related: [OSError, KeyboardInterrupt]
status: draft
---
When a signal arrived in the middle of a slow system call (like reading from a pipe), the call used to stop with `InterruptedError`. Since Python 3.5, most calls are retried, so you'll almost never see it.

```python
import errno
print(type(OSError(errno.EINTR, "Interrupted system call")).__name__)
```

```output
InterruptedError
```

Don't confuse it with [[KeyboardInterrupt]], which is what Ctrl+C raises.
