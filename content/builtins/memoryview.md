---
title: memoryview()
summary: Gives a window onto the bytes of another object, without copying them.
signature: memoryview(object)
related: [bytes(), bytearray()]
status: draft
---
Slicing [[bytes()]] or [[bytearray()]] normally copies the data. A `memoryview` lets you look at (and, for mutable data, change) part of the original bytes **without copying**. That matters when you're handling big files, images or network buffers.

```python
data = bytearray(b"hello world")
view = memoryview(data)
part = view[0:5]
part[0] = ord("j")
print(data)
print(bytes(part))
```

```output
bytearray(b'jello world')
b'jello'
```

Changing `part` changed `data`, because they share the same memory.

## Read-only views

A view of an immutable `bytes` object is read-only.

```python
view = memoryview(b"abc")
print(view[1], view.readonly)
view[0] = 65
```

```output
98 True
Traceback (most recent call last):
  File "<string>", line 3, in <module>
TypeError: cannot modify read-only memory
```

This is an advanced, performance-oriented tool. You can safely skip it until you're working with large binary data.
