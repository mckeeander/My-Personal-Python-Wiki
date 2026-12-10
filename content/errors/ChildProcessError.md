---
title: ChildProcessError
summary: Raised when an operation on a child process fails, like waiting when there are no children.
parent: OSError
related: [ProcessLookupError, OSError]
status: draft
---
```python nobrowser
import os
os.waitpid(-1, 0)
```

```output
Traceback (most recent call last):
  File "<string>", line 2, in <module>
ChildProcessError: [Errno 10] No child processes
```

`os.waitpid(-1, 0)` waits for *any* child process, but this program started none. In everyday code you'd use the `subprocess` module, which manages child processes for you.
