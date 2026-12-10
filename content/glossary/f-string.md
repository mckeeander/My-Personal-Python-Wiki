---
title: f-string
summary: A string literal with f before the quotes, where {expressions} are filled in.
aliases: [f-strings, formatted string literal]
related: [str, format(), print()]
status: draft
---
An **f-string** (formatted string literal, Python 3.6+) lets you put expressions directly inside text.

```python
name, score = "Ana", 0.9137
print(f"{name} scored {score:.1%}")
print(f"{2 + 3 = }")
print(f"{name!r:>8}|")
```

```output
Ana scored 91.4%
2 + 3 = 5
   'Ana'|
```

- After `:` comes a format spec, the same as in [[format()]].
- `=` (3.8+) shows the expression and its value, which is useful for debugging.
- `!r` uses `repr()` instead of `str()`.

They're the clearest and fastest way to build strings from values.
