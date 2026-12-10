---
title: Unicode
summary: The standard that gives every character in every writing system its own number.
related: [code point, encoding, str]
status: draft
---
**Unicode** is the worldwide list of characters: every alphabet, symbols, and emoji. Each character has a number called its [[code point]]. A Python `str` is a sequence of Unicode characters, so it can hold any language.

```python
for ch in "aé€😀":
    print(ch, ord(ch))
```

```output
a 97
é 233
€ 8364
😀 128512
```

To save or send text, it has to be turned into bytes with an [[encoding]], almost always UTF-8.
