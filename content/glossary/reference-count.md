---
title: reference count
summary: How many names and containers refer to an object. At zero, it's deleted.
aliases: [reference counting, refcount]
related: [garbage collection, weak reference]
status: draft
---
CPython keeps a **reference count** on every object: how many variables, list slots, attributes and so on refer to it. Assigning a name adds one, and deleting the name or reassigning it takes one away. When the count reaches zero, the object is freed right away.

```python
import sys
items = []
print(sys.getrefcount(items))
```

```output
...
```

The number includes temporary references, so it's usually higher than you'd expect. See [[garbage collection]].
