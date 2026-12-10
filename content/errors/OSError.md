---
title: OSError
summary: The base class for errors from the operating system: files, folders, processes and networks.
signature: OSError(errno, strerror, filename)
aliases: [IOError, EnvironmentError]
parent: Exception
related: [FileNotFoundError, PermissionError, open()]
status: draft
---
When anything goes wrong talking to the operating system, Python raises an `OSError` subclass. The exception carries the system's error number (`errno`), its description (`strerror`) and, for file problems, the `filename`.

```python
import errno
try:
    open("no_such_file.txt")
except OSError as err:
    print(type(err).__name__)
    print(err.errno == errno.ENOENT, err.strerror, err.filename)
```

```output
FileNotFoundError
True No such file or directory no_such_file.txt
```

## Python picks the subclass for you

When you create an `OSError` with an error number, you get the matching subclass. That's why you can catch specific problems like [[FileNotFoundError]] instead of checking numbers.

```python
import errno
for code in [errno.ENOENT, errno.EACCES, errno.ECONNREFUSED, errno.ETIMEDOUT]:
    print(type(OSError(code, "x")).__name__)
```

```output
FileNotFoundError
PermissionError
ConnectionRefusedError
TimeoutError
```

`IOError` and `EnvironmentError` are old names for `OSError`, kept so old code still works.
