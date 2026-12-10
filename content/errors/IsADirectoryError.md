---
title: IsADirectoryError
summary: Raised when a file operation is used on a folder, like open() on a directory.
parent: OSError
related: [NotADirectoryError, open(), FileNotFoundError]
status: draft
---
```python
import os
os.mkdir("data")
open("data")
```

```output
Traceback (most recent call last):
  File "<string>", line 3, in <module>
IsADirectoryError: [Errno 21] Is a directory: 'data'
```

You probably meant a file *inside* the folder (`data/scores.csv`), or you wanted to list the folder with `os.listdir()` or `Path("data").iterdir()`. On Windows, the same mistake usually raises [[PermissionError]] instead.
