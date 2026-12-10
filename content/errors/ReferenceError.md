---
title: ReferenceError
summary: Raised when you use a weak reference proxy whose object has already been deleted.
parent: Exception
related: [identity, MemoryError]
status: draft
---
A *weak reference* points at an object without keeping it alive. A `weakref.proxy` acts like the object until the object is gone. After that, using the proxy raises `ReferenceError`.

```python
import weakref

class Node:
    name = "n1"

node = Node()
proxy = weakref.proxy(node)
print(proxy.name)
del node
print(proxy.name)
```

```output
n1
Traceback (most recent call last):
  File "<string>", line 9, in <module>
ReferenceError: weakly-referenced object no longer exists
```

Weak references are used for caches and to avoid reference cycles. You won't need them early on.
