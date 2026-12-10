---
title: text file
summary: A file read and written as str, using an encoding. Opened with "r" or "w".
aliases: [text files, text mode]
related: [binary file, encoding, Files]
status: draft
---
A **text file** holds characters: `.txt`, `.csv`, `.py`, `.json`, `.html`. When you open one without `"b"` in the mode, Python decodes the bytes into `str` using an [[encoding]], and translates line endings to `\n` (see [[universal newlines]]).

```python norun
with open("notes.txt", encoding="utf-8") as f:
    text = f.read()
```

Compare [[binary file]].
