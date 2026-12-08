---
title: NotADirectoryError
summary: Raised when a folder operation is used on a file, or a path goes "through" a file.
parent: OSError
related: [IsADirectoryError, FileNotFoundError]
status: draft
---
```python
import os
open("notes.txt", "w").close()
os.listdir("notes.txt")
```

```output
Traceback (most recent call last):
  File "<string>", line 3, in <module>
NotADirectoryError: [Errno 20] Not a directory: 'notes.txt'
```

It also appears for paths like `notes.txt/extra`, where something that should be a folder is actually a file. Check with `os.path.isdir()` or `Path.is_dir()`.
