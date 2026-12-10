---
title: pathlib
summary: File paths as objects: join them with /, pull out names and extensions, and read, write and find files.
signature: from pathlib import Path
aliases: [Path]
related: [Files, os, open(), with]
order: 04
status: draft
---
`pathlib` treats a file path as an object instead of a string. This makes common jobs short and readable. It works on Windows, macOS and Linux without you having to think about `/` versus `\`.

It's the modern way to handle paths. Older code uses `os.path` for the same jobs (see [[os]]).

> **Note:** the examples below run on Linux, which writes paths with `/`. On Windows, printing a path shows `\` instead.

### pathlib.Path

The class you'll use. Build paths with the `/` operator, then read their parts as attributes.

```python
from pathlib import Path

p = Path("projects") / "wiki" / "notes.txt"
print(p)
print(p.name, p.stem, p.suffix)
print(p.parent)
```

```output
projects/wiki/notes.txt
notes.txt notes .txt
projects/wiki
```

Making a `Path` doesn't touch the disk. The file doesn't have to exist.

### Path.write_text()

Writes a string to a file, creating it or replacing what was there. It opens and closes the file for you.

```python
from pathlib import Path

p = Path("hello.txt")
p.write_text("hi there\n")
print(p.exists(), p.stat().st_size)
```

```output
True 9
```

### Path.read_text()

Reads a whole text file into one string. Add `.splitlines()` to get a list of lines.

```python
from pathlib import Path

Path("todo.txt").write_text("milk\neggs\nbread\n")
for line in Path("todo.txt").read_text().splitlines():
    print("-", line)
```

```output
- milk
- eggs
- bread
```

For very large files, loop over `open()` instead, so the whole file isn't loaded at once (see [[Files]]).

### Path.exists()

Checks whether there's anything at this path. `is_file()` and `is_dir()` tell you what kind of thing it is.

```python
from pathlib import Path

print(Path("nope.txt").exists())
Path("data").mkdir()
print(Path("data").exists(), Path("data").is_dir(), Path("data").is_file())
```

```output
False
True True False
```

### Path.mkdir()

Makes a folder. `parents=True` also makes any missing folders above it, and `exist_ok=True` means "fine if it's already there".

```python
from pathlib import Path

Path("out/2026/12").mkdir(parents=True, exist_ok=True)
print(Path("out/2026/12").is_dir())
```

```output
True
```

### Path.glob()

Finds paths that match a pattern. `*` matches any name. `**` also searches every folder below.

```python
from pathlib import Path

for name in ["a.txt", "b.txt", "c.csv"]:
    Path(name).write_text("")
print(sorted(p.name for p in Path(".").glob("*.txt")))
```

```output
['a.txt', 'b.txt']
```

The order `glob` finds files in isn't fixed, so the example sorts them.

### Path.iterdir()

Lists what's directly inside a folder.

```python
from pathlib import Path

Path("music").mkdir()
Path("music/song.mp3").write_text("")
Path("music/cover.jpg").write_text("")
print(sorted(p.name for p in Path("music").iterdir()))
```

```output
['cover.jpg', 'song.mp3']
```

### Path.with_suffix()

A copy of the path with a different extension. `with_name()` and `with_stem()` swap the other parts.

```python
from pathlib import Path

print(Path("notes/report.md").with_suffix(".html"))
print(Path("notes/report.md").with_stem("summary"))
```

```output
notes/report.html
notes/summary.md
```

### Path.unlink()

Deletes a file. (Use `rmdir()` for an empty folder.)

```python
from pathlib import Path

p = Path("temp.txt")
p.write_text("x")
p.unlink()
print(p.exists())
```

```output
False
```

Deleting a file that isn't there raises [[FileNotFoundError]], unless you pass `missing_ok=True`.
