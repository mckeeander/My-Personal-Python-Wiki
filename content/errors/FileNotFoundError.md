---
title: FileNotFoundError
summary: Raised when a file or folder you asked for doesn't exist.
parent: OSError
related: [open(), OSError, FileExistsError]
status: draft
---
```python
with open("settings.json") as f:
    print(f.read())
```

```output
Traceback (most recent call last):
  File "<string>", line 1, in <module>
FileNotFoundError: [Errno 2] No such file or directory: 'settings.json'
```

## The usual cause: the working directory

Python looks for a relative path like `"settings.json"` in the folder you **ran Python from**, not the folder the script is in. Build paths from the script's own location instead:

```python norun
from pathlib import Path
here = Path(__file__).parent
with open(here / "settings.json", encoding="utf-8") as f:
    ...
```

## Handling a missing file

```python
from pathlib import Path
path = Path("settings.json")
print(path.exists())
try:
    text = path.read_text()
except FileNotFoundError:
    text = "{}"
print(text)
```

```output
False
{}
```
