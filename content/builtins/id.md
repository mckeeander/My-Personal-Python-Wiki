---
title: id()
summary: Returns a number that identifies an object uniquely while it exists.
signature: id(object)
related: [hash(), type(), is]
status: draft
---
Every object has an identity that never changes while it's alive. `id()` returns that identity as an integer. Two names with the same `id` point at the **same object**, not just equal ones.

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

`x is y` is exactly `id(x) == id(y)`. You'll write `is` far more often, mainly as `x is None`.

```python
a = [1]
b = a
print(a is b, a is [1])
```

```output
True False
```

## Gotchas

- The number itself means nothing useful (in CPython it's a memory address) and changes between runs.
- After an object is deleted, its id can be reused by a new object.
- Python reuses some small values, so `id()` of equal small ints or short strings may match. Never rely on that; compare values with `==`.
