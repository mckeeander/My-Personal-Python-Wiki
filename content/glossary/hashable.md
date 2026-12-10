---
title: hashable
summary: Has a fixed hash value, so it can be a dict key or a set member.
aliases: [hash]
related: [mutable, dict, set]
status: draft
---
A **hashable** object has a hash (a number from `hash(obj)`) that never changes while it exists. Dicts and sets use that number to find items quickly, so only hashable objects can be dict keys or set members.

Most immutable built-ins are hashable. Mutable containers aren't, because their contents (and so their hash) could change.

```python
print(hash("abc") == hash("abc"))
d = {(1, 2): "tuple key works"}
print(d[(1, 2)])
d[[1, 2]] = "list key fails"
```

```output
True
tuple key works
Traceback (most recent call last):
  File "<string>", line 4, in <module>
TypeError: unhashable type: 'list'
```
