---
title: iterable
summary: Any object you can loop over with for, one item at a time.
aliases: [iterables]
related: [iterator, for, list]
status: draft
---
An **iterable** is anything a `for` loop can walk through: lists, tuples, strings, dicts, sets, ranges, files and generators are all iterables.

Technically, an object is iterable if `iter(obj)` works on it, which means it has an `__iter__` method (or an old-style `__getitem__`). Calling `iter()` gives you an [[iterator]], and that's what the loop actually pulls items from.

```python
for ch in "hi":
    print(ch)
```

```output
h
i
```

Not iterable: numbers. `for n in 5:` raises `TypeError: 'int' object is not iterable`.
