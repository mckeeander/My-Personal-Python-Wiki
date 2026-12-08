---
title: ProcessLookupError
summary: Raised when a process with the given ID doesn't exist.
parent: OSError
related: [ChildProcessError, OSError]
status: draft
---
```python nobrowser
import os
os.kill(2_000_000_000, 0)
```

```output
Traceback (most recent call last):
  File "<string>", line 2, in <module>
ProcessLookupError: [Errno 3] No such process
```

Signal `0` doesn't do anything to a process; it's a common way to ask "does this process exist?". Usually the process has already finished by the time you look for it.
