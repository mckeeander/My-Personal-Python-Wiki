---
title: weak reference
summary: A reference that doesn't keep its object alive. Made with the weakref module.
aliases: [weak references, weakref, strong reference]
related: [reference count, garbage collection]
status: draft
---
Normal references keep an object alive: as long as one exists, the object isn't deleted. A **weak reference** points at an object without counting towards its [[reference count]], so the object can still be deleted. After that, the weak reference gives `None`.

```python
import weakref

class Thing:
    pass

t = Thing()
r = weakref.ref(t)
print(r() is t)
del t
print(r())
```

```output
True
None
```

They're used for caches that shouldn't stop objects being freed. See [[ReferenceError]].
