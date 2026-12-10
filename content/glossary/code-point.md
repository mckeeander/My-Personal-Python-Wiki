---
title: code point
summary: The number Unicode gives to a character, like 97 for "a".
aliases: [code points]
related: [Unicode, ord(), chr()]
status: draft
---
Every character in [[Unicode]] has a number called its **code point**. [[ord()]] gives you a character's code point, and [[chr()]] goes back.

```python
print(ord("a"), ord("é"), chr(128512))
```

```output
97 233 😀
```

A Python `str` is a sequence of code points. How those numbers become bytes is decided by an [[encoding]].
