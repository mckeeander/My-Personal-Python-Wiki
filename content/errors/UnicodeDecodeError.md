---
title: UnicodeDecodeError
summary: Raised when bytes aren't valid in the encoding used to read them as text.
parent: UnicodeError
related: [UnicodeEncodeError, bytes.decode(), open()]
status: draft
---
Usually you've opened a file with the wrong encoding. For example, a file saved in Windows' cp1252 read as UTF-8, or a binary file (like an image) read as text.

```python
data = "café".encode("cp1252")
print(data)
print(data.decode("utf-8"))
```

```output
b'caf\xe9'
Traceback (most recent call last):
  File "<string>", line 3, in <module>
UnicodeDecodeError: 'utf-8' codec can't decode byte 0xe9 in position 3: unexpected end of data
```

## How to fix it

- Find out the file's real encoding and pass it: `open(path, encoding="cp1252")`.
- For binary files, open in binary mode: `open(path, "rb")`.
- As a last resort, `errors="replace"` swaps bad bytes for `�`:

```python
print(b"caf\xe9".decode("utf-8", errors="replace"))
```

```output
caf�
```
