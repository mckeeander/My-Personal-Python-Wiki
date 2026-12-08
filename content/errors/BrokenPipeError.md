---
title: BrokenPipeError
summary: Raised when writing to a pipe or socket whose other end has closed.
parent: ConnectionError
related: [ConnectionResetError, print()]
status: draft
---
You were sending data, but the receiver had already gone. A classic case is piping a script's output into `head`: once `head` has printed its lines it exits, and the script's next `print` hits a closed pipe.

```text
$ python3 big_report.py | head -3
...
BrokenPipeError: [Errno 32] Broken pipe
```

```python
import errno
print(type(OSError(errno.EPIPE, "Broken pipe")).__name__)
```

```output
BrokenPipeError
```

For command-line tools, catching it and exiting quietly is normal.
