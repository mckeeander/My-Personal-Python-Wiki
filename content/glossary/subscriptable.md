---
title: subscriptable
summary: Can be indexed with square brackets, like a list, str or dict.
aliases: [subscript, subscripting, not subscriptable]
related: [TypeError, Container dunders]
status: draft
---
An object is **subscriptable** if you can use `obj[...]` on it. Lists, tuples, strings, dicts and ranges are. Numbers, sets and `None` aren't. It works through the `__getitem__` method.

```python
value = None
try:
    value[0]
except TypeError as err:
    print(err)
```

```output
'NoneType' object is not subscriptable
```

This error usually means a function returned `None` when you expected a list or dict. See [[TypeError]].
