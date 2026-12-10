---
title: encoding
summary: The rule for turning text into bytes and back, like UTF-8.
aliases: [encodings, UTF-8, text encoding]
related: [Unicode, str.encode(), bytes.decode()]
status: draft
---
An **encoding** says how each character is stored as bytes. **UTF-8** is the standard: it can store every [[Unicode]] character and uses one byte for plain ASCII.

```python
data = "café".encode("utf-8")
print(data, len(data))
print(data.decode("utf-8"))
```

```output
b'caf\xc3\xa9' 5
café
```

Reading bytes with the wrong encoding gives [[UnicodeDecodeError]] or garbled text. Always pass `encoding="utf-8"` to [[open()]] for text files.
