---
title: escape sequence
summary: A backslash code in a string, like \n for a newline or \t for a tab.
aliases: [escape sequences, escape character, backslash escape]
related: [raw string, str]
status: draft
---
An **escape sequence** is a backslash followed by a character, used to write things you can't type directly into a string.

| Escape | Means |
|---|---|
| `\n` | newline |
| `\t` | tab |
| `\\` | one backslash |
| `\"` `\'` | a quote inside a string |
| `\u00e9` | a character by its [[code point]] |

```python
print("one\ttwo\nthree")
```

```output
one	two
three
```

To turn escapes off, use a [[raw string]].
