---
title: triple-quoted string
summary: A string in """three quotes""" that can run over several lines.
aliases: [triple-quoted strings, triple quotes, multi-line string]
related: [str, docstring]
status: draft
---
A **triple-quoted string** starts and ends with three quotes, `"""` or `'''`. It can contain real line breaks and both kinds of quote without escaping.

```python
poem = """Roses are red,
"Violets" are blue."""
print(poem)
```

```output
Roses are red,
"Violets" are blue.
```

[[docstring|Docstrings]] are written as triple-quoted strings.
