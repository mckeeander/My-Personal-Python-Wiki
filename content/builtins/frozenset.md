---
title: frozenset()
summary: Makes an immutable set: unique items, no order, and it can't be changed after creation.
signature: frozenset(iterable=set())
related: [set(), tuple(), hash()]
status: draft
---
A `frozenset` is a [[set()]] that can't be changed. It has all the read-only set operations (union, intersection, membership tests) but no `add`, `remove` or `clear`.

```python
vowels = frozenset("aeiou")
print("e" in vowels)
print(len(vowels))
print(frozenset([3, 1, 3, 2]))
```

```output
True
5
frozenset({1, 2, 3})
```

## Why would you want that?

Since it's immutable, a frozenset is hashable. That means it can be a dict key or go inside another set. A normal set can't.

```python
pairs = {frozenset({"Ana", "Ben"}): "teammates"}
print(pairs[frozenset({"Ben", "Ana"})])
```

```output
teammates
```

Order doesn't matter in sets, so `{"Ana", "Ben"}` and `{"Ben", "Ana"}` are the same key.

## Trying to change it

```python
fs = frozenset([1, 2])
fs.add(3)
```

```output
Traceback (most recent call last):
  File "<string>", line 2, in <module>
AttributeError: 'frozenset' object has no attribute 'add'
```
