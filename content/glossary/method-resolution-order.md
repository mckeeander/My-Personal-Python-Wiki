---
title: method resolution order
summary: The order Python searches a class and its parents to find an attribute.
related: [Inheritance, super()]
status: draft
---
The **method resolution order** (MRO) is the list of classes Python checks, in order, when you look up an attribute on an object. It starts with the object's own class and ends with `object`.

```python
class A: pass
class B(A): pass
class C(B): pass

print([k.__name__ for k in C.__mro__])
```

```output
['C', 'B', 'A', 'object']
```

With multiple inheritance, the MRO decides which parent's method wins, and [[super()]] follows it. See [[Inheritance]].
