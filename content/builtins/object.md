---
title: object()
summary: The base class of every class in Python. Calling it makes a featureless object.
signature: object()
related: [type(), issubclass(), super(), dir()]
status: draft
---
`object` sits at the top of every class family tree. When you write `class Dog:`, Python quietly makes it `class Dog(object):`. Everything `object` provides (like default `__repr__`, `__eq__` and `__hash__`) is inherited by every class.

```python
class Dog:
    pass

print(issubclass(Dog, object))
print(Dog.__mro__)
print(isinstance(42, object), isinstance(len, object))
```

```output
True
(<class '__main__.Dog'>, <class 'object'>)
True True
```

`__mro__` (method resolution order) is the list of classes Python searches for attributes, ending at `object`.

## A unique marker

A bare `object()` has no data and no attributes, and it's equal only to itself. That makes it perfect as a *sentinel*: a "nothing was passed" marker that can't be confused with `None` or any real value.

```python
MISSING = object()

def get(d, key, default=MISSING):
    if key in d:
        return d[key]
    if default is MISSING:
        raise KeyError(key)
    return default

print(get({"a": None}, "a"))
print(get({}, "b", None))
```

```output
None
None
```

You can't add attributes to a bare `object()`: it has no `__dict__`.
