---
title: truthy
summary: A value that counts as true in an if or while. Its opposite is falsy.
aliases: [truthiness, falsy]
related: [if, bool()]
status: draft
---
Python lets you use any value as a condition. **Falsy** values act like `False`. Everything else is **truthy**.

The falsy values are: `False`, `None`, zero of any number type (`0`, `0.0`), and empty containers (`""`, `[]`, `()`, `{}`, `set()`, `range(0)`).

```python
for value in [0, 7, "", "hi", [], [0], None]:
    print(repr(value), bool(value))
```

```output
0 False
7 True
'' False
'hi' True
[] False
[0] True
None False
```

`[0]` is truthy, because the list isn't empty, even though the item inside is falsy.
