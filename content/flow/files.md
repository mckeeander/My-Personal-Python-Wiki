---
title: Files
summary: Reading and writing text files, paths with pathlib, and the CSV and JSON formats.
order: 22
aliases: [file handling, reading files, writing files, pathlib]
related: [open(), Context managers, FileNotFoundError, UnicodeDecodeError]
status: draft
---
## Writing and reading

Use [[open()]] inside a `with` block, and always pass `encoding="utf-8"` for text:

```python
with open("todo.txt", "w", encoding="utf-8") as f:
    f.write("buy milk\n")
    f.write("call Ana\n")

with open("todo.txt", encoding="utf-8") as f:
    for line in f:
        print(line.rstrip("\n"))
```

```output
buy milk
call Ana
```

Looping over a file gives one line at a time, including its `\n`. `rstrip("\n")` removes it. (`print` adds its own.)

## Modes

| Mode | Means |
|---|---|
| `"r"` | read (default). Fails if missing. |
| `"w"` | write. **Erases** the file first, or creates it. |
| `"a"` | append to the end. |
| `"x"` | create; fails if it exists. |
| add `"b"` | binary (bytes), e.g. `"rb"` for images. |

## pathlib: the modern way

`pathlib.Path` represents a path as an object. `/` joins parts, and it has handy one-liners:

```python
from pathlib import Path

folder = Path("notes")
folder.mkdir(exist_ok=True)
file = folder / "day1.txt"
file.write_text("sunny", encoding="utf-8")
print(file.read_text(encoding="utf-8"))
print(file.name, file.stem, file.suffix)
print([p.name for p in folder.glob("*.txt")])
```

```output
sunny
day1.txt day1 .txt
['day1.txt']
```

`/` also works on Windows: pathlib uses the right separator for you.

## CSV

```python
import csv

rows = [{"name": "Ana", "score": 9}, {"name": "Ben", "score": 7}]
with open("scores.csv", "w", newline="", encoding="utf-8") as f:
    writer = csv.DictWriter(f, fieldnames=["name", "score"])
    writer.writeheader()
    writer.writerows(rows)

with open("scores.csv", newline="", encoding="utf-8") as f:
    for row in csv.DictReader(f):
        print(row["name"], int(row["score"]) * 10)
```

```output
Ana 90
Ben 70
```

CSV values always come back as strings, hence `int(...)`. The `newline=""` stops blank lines appearing on Windows.

## JSON

```python
import json
from pathlib import Path

settings = {"volume": 7, "theme": "green", "recent": ["a.txt"]}
Path("settings.json").write_text(json.dumps(settings, indent=2))
loaded = json.loads(Path("settings.json").read_text())
print(loaded["theme"], loaded == settings)
```

```output
green True
```

JSON stores dicts, lists, strings, numbers, booleans and `None`. Tuples come back as lists, and dict keys always become strings.
