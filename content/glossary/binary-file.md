---
title: binary file
summary: A file read and written as raw bytes, like an image or a zip. Opened with "rb" or "wb".
aliases: [binary files, binary mode]
related: [text file, bytes, open()]
status: draft
---
A **binary file** holds bytes that aren't meant to be read as text: images, audio, zip files, compiled programs. Open it with `"b"` in the mode, and you get [[bytes]] instead of `str`:

```python norun
with open("photo.jpg", "rb") as f:
    header = f.read(4)
```

No [[encoding]] is involved. Compare [[text file]].
