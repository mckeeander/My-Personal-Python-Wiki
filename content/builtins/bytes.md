---
title: bytes()
summary: Makes an immutable sequence of bytes, the raw data behind files, images and network messages.
signature: bytes(source=b'')
related: [bytearray(), str(), memoryview(), ord()]
status: draft
---
`bytes` is raw binary data: a sequence of integers from 0 to 255 that can't be changed. Text (`str`) is made of characters; bytes are what that text turns into when it's saved to a file or sent over a network.

```python
b = bytes("hi", "utf-8")
print(b)
print(b[0], list(b))
print(b.decode("utf-8"))
```

```output
b'hi'
104 [104, 105]
hi
```

The usual way round is `"text".encode()` to get bytes, and `b.decode()` to get text back.

## `bytes` literals

A `b` before the quotes makes a bytes value directly. Only ASCII characters are allowed inside; anything else must be written as an escape.

```python
print(b"abc" == bytes([97, 98, 99]))
print("é".encode("utf-8"))
print(len("é"), len("é".encode("utf-8")))
```

```output
True
b'\xc3\xa9'
1 2
```

One character can be several bytes, so `len()` of text and of its bytes can differ.

## Gotcha: `bytes` and `str` don't mix

```python
print(b"a" + "b")
```

```output
Traceback (most recent call last):
  File "<string>", line 1, in <module>
TypeError: can't concat str to bytes
```
