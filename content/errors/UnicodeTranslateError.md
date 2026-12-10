---
title: UnicodeTranslateError
summary: A rare Unicode error raised during character translation by codecs.
parent: UnicodeError
related: [UnicodeError, str.translate()]
status: draft
---
Codec error handlers raise this during "translation", which ordinary code almost never does. [[str.translate()]] does **not** raise it.

```python
err = UnicodeTranslateError("café", 3, 4, "no mapping")
print(err)
print(isinstance(err, ValueError))
```

```output
can't translate character '\xe9' in position 3: no mapping
True
```

You can skim this page. It's here so the tree is complete.
