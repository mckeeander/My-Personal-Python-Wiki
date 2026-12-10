---
title: built-in
summary: Available in Python without importing anything, like len(), int or ValueError.
aliases: [built-ins, builtin, builtins]
related: [namespace, scope]
status: draft
---
**Built-in** names are always available: functions like `print()` and `len()`, types like `int` and `dict`, constants like `True` and `None`, and exceptions like `ValueError`. They're in the `builtins` module, which is the last place Python looks when it finds a name.

```python
import builtins
print(builtins.len is len)
names = [n for n in dir(builtins) if not n.startswith("_")]
print(len(names) > 100)
```

```output
True
True
```

Built-ins aren't keywords, so you *can* reuse their names. But then you can't use the originals:

```python
list = [1, 2]
list("abc")
```

```output
Traceback (most recent call last):
  File "<string>", line 2, in <module>
TypeError: 'list' object is not callable
```

Don't name variables `list`, `dict`, `str`, `id`, `sum`, `max` or `input`.
