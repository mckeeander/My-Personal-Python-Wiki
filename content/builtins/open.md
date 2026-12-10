---
title: open()
summary: Opens a file for reading or writing and returns a file object.
signature: open(file, mode='r', encoding=None, ...)
related: [print(), with, bytes(), str()]
status: draft
---
`open()` connects your program to a file. Always use it with a `with` block. The block closes the file for you, even if an error happens.

```python
with open("notes.txt", "w", encoding="utf-8") as f:
    f.write("first line\n")
    f.write("second line\n")

with open("notes.txt", encoding="utf-8") as f:
    print(f.read())
```

```output
first line
second line

```

The empty last line is there because the file ends with `\n`, and `print` adds its own.

## Modes

| Mode | Meaning |
|---|---|
| `"r"` | read (the default); error if the file doesn't exist |
| `"w"` | write; **erases** the file first, or creates it |
| `"a"` | append to the end; creates the file if needed |
| `"x"` | create; error if the file already exists |
| `"b"` | add to any mode for binary (bytes), e.g. `"rb"` |
| `"+"` | add for reading and writing, e.g. `"r+"` |

## Reading line by line

Looping over a file gives one line at a time, so it works even for huge files.

```python
with open("list.txt", "w", encoding="utf-8") as f:
    f.write("apple\nfig\nkiwi\n")

with open("list.txt", encoding="utf-8") as f:
    for line in f:
        print(line.strip().upper())
```

```output
APPLE
FIG
KIWI
```

`.strip()` removes the newline at the end of each line.

## Gotchas

- Always pass `encoding="utf-8"` for text. Without it, the default depends on the computer, which causes bugs on Windows.
- Reading a missing file raises `FileNotFoundError`.
- `"w"` wipes an existing file without warning. If that would be a problem, use `"a"` or `"x"`.
