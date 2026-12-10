---
title: FileExistsError
summary: Raised when creating a file or folder that already exists.
parent: OSError
related: [FileNotFoundError, open(), OSError]
status: draft
---
```python
import os
os.mkdir("reports")
os.mkdir("reports")
```

```output
Traceback (most recent call last):
  File "<string>", line 3, in <module>
FileExistsError: [Errno 17] File exists: 'reports'
```

It also comes from `open(path, "x")`, the "create, but never overwrite" mode.

## How to fix it

Most functions that make folders have an option to accept a folder that already exists:

```python
import os
from pathlib import Path
os.makedirs("out/2026", exist_ok=True)
os.makedirs("out/2026", exist_ok=True)
Path("out/notes").mkdir(parents=True, exist_ok=True)
print(sorted(os.listdir("out")))
```

```output
['2026', 'notes']
```
