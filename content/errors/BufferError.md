---
title: BufferError
summary: Raised when a buffer operation isn't possible, like resizing a bytearray while a memoryview is open.
parent: Exception
related: [memoryview(), bytearray()]
status: draft
---
A [[memoryview()]] shares memory with the object it looks at. While the view exists, Python won't let that object change size, because the view would point at memory that moved.

```python
data = bytearray(b"abc")
view = memoryview(data)
data.append(100)
```

```output
Traceback (most recent call last):
  File "<string>", line 3, in <module>
BufferError: Existing exports of data: object cannot be re-sized
```

Release the view first, with `view.release()` or a `with memoryview(data) as view:` block. You'll only meet this with low-level binary data.
