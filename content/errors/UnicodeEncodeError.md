---
title: UnicodeEncodeError
summary: Raised when text contains a character the chosen encoding can't represent.
parent: UnicodeError
related: [UnicodeDecodeError, str.encode(), bytes]
status: draft
---
```python
print("café".encode("utf-8"))
print("café".encode("ascii"))
```

```output
b'caf\xc3\xa9'
Traceback (most recent call last):
  File "<string>", line 2, in <module>
UnicodeEncodeError: 'ascii' codec can't encode character '\xe9' in position 3: ordinal not in range(128)
```

ASCII only has 128 characters, and `é` isn't one of them. UTF-8 can encode every character, so use it unless something requires a different encoding.

## The `errors=` option

```python
print("café".encode("ascii", errors="replace"))
print("café".encode("ascii", errors="ignore"))
```

```output
b'caf?'
b'caf'
```

Replacing or dropping characters loses information, so fix the encoding when you can.
