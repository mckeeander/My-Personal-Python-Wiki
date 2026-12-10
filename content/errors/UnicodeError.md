---
title: UnicodeError
summary: The base class for problems converting between text (str) and bytes.
parent: ValueError
related: [UnicodeDecodeError, UnicodeEncodeError, str, bytes]
status: draft
---
Text (`str`) is made of characters. Files and networks use bytes. An **encoding** like UTF-8 converts between them. When a conversion fails, you get a `UnicodeError` subclass:

- [[UnicodeEncodeError]]: str → bytes failed (a character the encoding can't represent).
- [[UnicodeDecodeError]]: bytes → str failed (bytes that aren't valid in the encoding).
- [[UnicodeTranslateError]]: rare, during translation.

```python
print(UnicodeError.__mro__[1].__name__)
for cls in UnicodeError.__subclasses__():
    print(cls.__name__)
```

```output
ValueError
UnicodeDecodeError
UnicodeEncodeError
UnicodeTranslateError
```

The best way to avoid them: always write `encoding="utf-8"` when opening text files.
