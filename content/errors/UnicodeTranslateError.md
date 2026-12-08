---
title: UnicodeTranslateError
summary: A rare Unicode error raised during character translation by codecs.
parent: UnicodeError
related: [UnicodeError, str.translate()]
status: draft
---
This one is raised by codec error handlers during "translation", a process ordinary code almost never does. Note that [[str.translate()]] does **not** raise it.

```python
err = UnicodeTranslateError("café", 3, 4, "no mapping")
print(err)
print(isinstance(err, ValueError))
```

```output
can't translate character '\xe9' in position 3: no mapping
True
```

You can safely skim this page; it's here so the tree is complete.
