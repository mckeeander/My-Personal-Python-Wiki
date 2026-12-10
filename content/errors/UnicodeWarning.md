---
title: UnicodeWarning
summary: The base category for warnings related to Unicode. Rare today.
parent: Warning
related: [UnicodeError, Warning]
status: draft
---
In Python 2, comparing text and bytes caused `UnicodeWarning`s. In Python 3, text and bytes are kept completely separate, so this category is rarely used. Text problems now show up as [[UnicodeError]] exceptions instead.

```python
print(UnicodeWarning.__mro__[1].__name__)
```

```output
Warning
```
