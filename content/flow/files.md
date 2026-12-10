---
title: Files
summary: Read and write text files, build paths with pathlib, and use the CSV and JSON formats.
order: 22
aliases: [file handling, reading files, writing files]
related: [open(), Context managers, FileNotFoundError, UnicodeDecodeError]
status: draft
---
## Writing and reading

Use [[open()]] inside a `with` block. For text, always pass `encoding="utf-8"`:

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

Looping over a file gives you one line at a time, with its `\n` on the end. `rstrip("\n")` removes it. (`print` adds its own.)

## Modes

| Mode | Meaning |
|---|---|
| `"r"` | read (the default). Fails if the file is missing. |
| `"w"` | write. **Erases** the file first, or creates it. |
| `"a"` | add to the end. |
| `"x"` | create. Fails if the file exists. |
| add `"b"` | binary (bytes), e.g. `"rb"` for images. |

## pathlib: the modern way

`pathlib.Path` treats a path as an object. `/` joins parts, and it has one-line methods for common jobs:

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

`/` works on Windows too: pathlib uses the right separator for you.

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

CSV values always come back as strings, so the numbers need `int(...)`. `newline=""` stops blank lines from appearing on Windows.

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
