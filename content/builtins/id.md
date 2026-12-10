---
title: id()
summary: Returns a number that identifies an object uniquely while it exists.
signature: id(object)
related: [hash(), type(), is]
status: draft
---
Every object has an identity that never changes while it exists. `id()` returns that identity as an integer. When two names have the same `id`, they refer to the **same object**, not only equal ones.

```python
a = [1, 2]
b = a
c = [1, 2]
print(id(a) == id(b))
print(id(a) == id(c))
print(a == c)
```

```output
True
False
True
```

`a` and `c` are equal (same contents) but separate lists. `a` and `b` are one list with two names.

## `id()` and the `is` operator

`x is y` is the same as `id(x) == id(y)`. You'll write `is` much more often, mostly as `x is None`.

```python
a = [1]
b = a
print(a is b, a is [1])
```

```output
True False
```

## Gotchas

- The number itself isn't useful (in CPython it's a memory address), and it changes between runs.
- After an object is deleted, a new object can reuse its id.
- Python reuses some small values, so equal small ints or short strings may have the same `id()`. Don't rely on that. Compare values with `==`.
