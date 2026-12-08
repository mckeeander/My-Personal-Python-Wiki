---
title: bytes
summary: Immutable sequences of raw bytes (0-255), written like b"data".
related: [bytes(), bytearray(), str, memoryview()]
order: 6
status: draft
---
`bytes` is binary data: what files, images and network messages are made of. A `bytes` literal has a `b` before the quotes.

```python
data = b"hello"
print(type(data))
print(data[0], data[1:3])
print(list(data))
```

```output
<class 'bytes'>
104 b'el'
[104, 101, 108, 108, 111]
```

Indexing gives an `int`; slicing gives `bytes`.

## Text vs bytes

A `str` is characters; `bytes` is the encoded form. You move between them with an *encoding*, almost always UTF-8.

```python
text = "café ☕"
raw = text.encode("utf-8")
print(raw)
print(len(text), len(raw))
print(raw.decode("utf-8"))
```

```output
b'caf\xc3\xa9 \xe2\x98\x95'
6 9
café ☕
```

A rule of thumb: decode bytes into `str` as soon as data comes in, work with `str`, and encode only when sending data out.

## Methods

Most `str` methods exist for bytes too (`split`, `replace`, `startswith`...), and there are some extras.

```python
print(b"a,b,c".split(b","))
print(bytes.fromhex("4ade80"))
print(b"\x4a\xde\x80".hex())
```

```output
[b'a', b'b', b'c']
b'J\xde\x80'
4ade80
```

For a mutable version, see [[bytearray()]].
