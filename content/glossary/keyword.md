---
title: keyword
summary: A reserved word with special meaning in Python's grammar, like if, def or return. It can't be used as a name.
aliases: [keywords, soft keyword, reserved word]
related: [statement, built-in]
status: draft
---
A **keyword** is a word Python's grammar reserves for itself. Python 3.13 has 35 of them, and you can't use them as variable names.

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

**Soft keywords** (`match`, `case`, `_`, `type`) only act as keywords in specific places, so they're still allowed as ordinary names elsewhere. `print` isn't a keyword at all; it's a built-in function. See the Keywords section for a page on each one.
