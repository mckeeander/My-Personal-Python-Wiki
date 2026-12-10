---
title: bytearray()
summary: Makes a mutable sequence of bytes (whole numbers 0-255) that you can change in place.
signature: bytearray(source=b'')
related: [bytes(), memoryview(), list()]
status: draft
---
A `bytearray` is like [[bytes()]], but mutable: you can change, add and remove bytes after it's made. Each item is an integer from 0 to 255.

```python
data = bytearray(b"hat")
data[0] = ord("c")
data.append(ord("s"))
print(data)
print(list(data))
```

```output
bytearray(b'cats')
[99, 97, 116, 115]
```

## Ways to make one

```python
print(bytearray(3))
print(bytearray([72, 105]))
print(bytearray("hé", "utf-8"))
```

```output
bytearray(b'\x00\x00\x00')
bytearray(b'Hi')
bytearray(b'h\xc3\xa9')
```

An integer makes that many zero bytes. A list of numbers makes those bytes. A string needs an encoding, which says how to turn characters into bytes. `é` takes two bytes in UTF-8.

## Gotcha: items are numbers

Indexing gives an `int`, not a one-letter string. Slicing gives a `bytearray`.

```python
data = bytearray(b"abc")
print(data[0], data[0:1])
```

```output
97 bytearray(b'a')
```

## Methods

A bytearray has every [[bytes]] method, plus 8 list-style methods that change it in place: `append`, `extend`, `insert`, `pop`, `remove`, `reverse`, `clear` and `copy`. They work like the [[list]] versions, but items must be integers from 0 to 255.

```python
buf = bytearray(b"abc")
buf.extend(b"de")
buf.insert(0, ord(">"))
print(buf.pop(), buf)
buf.reverse()
print(buf)
```

```output
101 bytearray(b'>abcd')
bytearray(b'dcba>')
```

