---
title: keyword
summary: A reserved word with special meaning in Python's grammar, like if, def or return. It can't be used as a name.
aliases: [keywords, soft keyword, reserved word]
related: [statement, built-in]
status: draft
---
A **keyword** is a word that Python's grammar reserves for itself. Python 3.13 has 35 of them, and you can't use them as variable names.

```python
import keyword
print(len(keyword.kwlist))
print(keyword.iskeyword("for"), keyword.iskeyword("print"))
print(keyword.softkwlist)
```

```output
35
True False
['_', 'case', 'match', 'type']
```

**Soft keywords** (`match`, `case`, `_`, `type`) only act as keywords in certain places, so you can still use them as ordinary names elsewhere. `print` isn't a keyword at all. It's a built-in function. The Keywords section has a page for each one.
