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

Bytes have 42 methods. Three are their own; the other 39 work just like the [[str]] methods with the same names, except that arguments must be bytes too.

### bytes.decode()

Turns bytes back into text using an encoding (UTF-8 by default). The reverse of [[str.encode()]].

```python
data = b"caf\xc3\xa9"
print(data.decode())
print(b"caf\xe9".decode("utf-8", errors="replace"))
```

```output
café
caf�
```

`errors="replace"` swaps undecodable bytes for `�` instead of raising `UnicodeDecodeError`.

### bytes.hex()

Writes each byte as two hex digits. An optional separator makes it easier to read.

```python
print(b"\x4a\xde\x80".hex())
print(b"\x4a\xde\x80".hex(":"))
```

```output
4ade80
4a:de:80
```

### bytes.fromhex()

A class method, the reverse of `hex()`. Spaces between pairs are allowed.

```python
print(bytes.fromhex("4a de 80"))
```

```output
b'J\xde\x80'
```

### Shared with str

These behave like their `str` versions (click one for details): [[str.capitalize()|capitalize]], [[str.center()|center]], [[str.count()|count]], [[str.endswith()|endswith]], [[str.expandtabs()|expandtabs]], [[str.find()|find]], [[str.index()|index]], [[str.isalnum()|isalnum]], [[str.isalpha()|isalpha]], [[str.isascii()|isascii]], [[str.isdigit()|isdigit]], [[str.islower()|islower]], [[str.isspace()|isspace]], [[str.istitle()|istitle]], [[str.isupper()|isupper]], [[str.join()|join]], [[str.ljust()|ljust]], [[str.lower()|lower]], [[str.lstrip()|lstrip]], [[str.maketrans()|maketrans]], [[str.partition()|partition]], [[str.removeprefix()|removeprefix]], [[str.removesuffix()|removesuffix]], [[str.replace()|replace]], [[str.rfind()|rfind]], [[str.rindex()|rindex]], [[str.rjust()|rjust]], [[str.rpartition()|rpartition]], [[str.rsplit()|rsplit]], [[str.rstrip()|rstrip]], [[str.split()|split]], [[str.splitlines()|splitlines]], [[str.startswith()|startswith]], [[str.strip()|strip]], [[str.swapcase()|swapcase]], [[str.title()|title]], [[str.translate()|translate]], [[str.upper()|upper]], [[str.zfill()|zfill]].

The `str` methods missing here are the text-specific ones: `casefold`, `encode`, `format`, `format_map`, `isdecimal`, `isidentifier`, `isnumeric` and `isprintable`.

```python
print(b"a,b,c".split(b","))
print(b"Hello".upper(), b"  pad ".strip())
print(b"a,b".split(","))
```

```output
[b'a', b'b', b'c']
b'HELLO' b'pad'
Traceback (most recent call last):
  File "<string>", line 3, in <module>
TypeError: a bytes-like object is required, not 'str'
```

For a mutable version, see [[bytearray()]].
