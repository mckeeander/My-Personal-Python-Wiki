---
title: os
summary: Talk to the operating system: environment variables, the current folder, and making, renaming and walking files and folders.
signature: import os
related: [pathlib, sys, Files, Virtual environments]
order: 10
status: draft
---
`os` is how Python talks to the operating system: Windows, macOS or Linux. It reads **environment variables**, tells you which folder you're in, and makes, renames, deletes and walks through files and folders.

For working with paths, [[pathlib]] is usually easier: `Path("a") / "b"` instead of `os.path.join("a", "b")`. You'll still see `os` a lot, though, especially for environment variables and in older code.

### os.getcwd()

The **c**urrent **w**orking **d**irectory: the folder that relative paths like `"notes.txt"` start from. It depends on where you ran the program, so the output here is a wildcard.

```python
import os

print(os.getcwd())
```

```output
/...
```

`os.chdir(path)` changes it.

### os.listdir()

The names of everything directly inside a folder (the current folder if you don't give one). The order isn't fixed, so sort it if you need an order.

```python
import os

for name in ["b.txt", "a.txt"]:
    open(name, "w").close()
os.mkdir("photos")
print(sorted(os.listdir()))
```

```output
['a.txt', 'b.txt', 'photos']
```

### os.environ

The environment variables, as a dict-like object. Programs use them for settings and secrets that shouldn't be written into the code, like API keys.

```python
import os

os.environ["APP_MODE"] = "testing"
print(os.environ["APP_MODE"])
print(os.environ.get("NOT_SET_ANYWHERE", "default"))
```

```output
testing
default
```

Setting a variable this way only affects this program (and programs it starts), not your whole computer.

### os.getenv()

A shortcut for `os.environ.get()`. It returns `None`, or your default, if the variable isn't set.

```python
import os

debug = os.getenv("DEBUG_LEVEL", "0")
print(debug, type(debug))
```

```output
0 <class 'str'>
```

Environment variables are always strings, so convert them (`int(debug)`) before doing maths.

### os.path

The older, string-based toolkit for paths. Each job [[pathlib]] does with a method, `os.path` does with a function.

```python
import os.path

p = os.path.join("projects", "wiki", "notes.txt")
print(p)
print(os.path.basename(p), os.path.dirname(p))
print(os.path.splitext(p))
print(os.path.exists(p))
```

```output
projects/wiki/notes.txt
notes.txt projects/wiki
('projects/wiki/notes', '.txt')
False
```

### os.makedirs()

Makes a folder and any missing folders above it. `exist_ok=True` means "fine if it's already there". (`os.mkdir()` only makes one level.)

```python
import os

os.makedirs("out/2026/12", exist_ok=True)
print(os.path.isdir("out/2026/12"))
```

```output
True
```

### os.rename()

Renames or moves a file or folder.

```python
import os

open("draft.txt", "w").close()
os.rename("draft.txt", "final.txt")
print(os.path.exists("draft.txt"), os.path.exists("final.txt"))
```

```output
False True
```

### os.remove()

Deletes a file. `os.rmdir()` deletes an empty folder. To delete a folder and everything in it, use `shutil.rmtree()`. Deleted files don't go to the bin.

```python
import os

open("old.log", "w").close()
os.remove("old.log")
print(os.path.exists("old.log"))
```

```output
False
```

### os.walk()

Goes through a folder and every folder inside it. For each folder, it gives `(folder, subfolders, files)`.

```python
import os

os.makedirs("site/css")
os.makedirs("site/js")
open("site/index.html", "w").close()
open("site/css/style.css", "w").close()

for folder, subfolders, files in os.walk("site"):
    subfolders.sort()   # walk the subfolders in a fixed order
    print(folder, sorted(files))
```

```output
site ['index.html']
site/css ['style.css']
site/js []
```

Changing `subfolders` in place controls the walk: sorting it fixes the order, and removing a name skips that folder.
