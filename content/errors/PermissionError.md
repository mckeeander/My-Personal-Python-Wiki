---
title: PermissionError
summary: Raised when the operating system refuses access to a file, folder or action.
parent: OSError
related: [OSError, open(), FileNotFoundError]
status: draft
---
You tried to read, write or run something your user account isn't allowed to, like a system file, or a file another program has locked (common on Windows when a file is open in Excel).

```python norun
open("/etc/shadow")
# PermissionError: [Errno 13] Permission denied: '/etc/shadow'
```

```python
import errno
err = OSError(errno.EACCES, "Permission denied", "report.xlsx")
print(type(err).__name__, "-", err)
```

```output
PermissionError - [Errno 13] Permission denied: 'report.xlsx'
```

(The first example is `norun` because whether it fails depends on who runs it.)

## How to fix it

- Close the file in other programs.
- Write somewhere you own: your home folder, not the system or program folders.
- Check the file's permissions; avoid reaching for `sudo` or "run as administrator" unless you understand why it's needed.
