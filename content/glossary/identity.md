---
title: identity
summary: Which object a value is, as opposed to what it's equal to. Compared with is.
related: [object, id(), is, variable]
status: draft
---
Every object has an **identity** that stays the same for its whole life. Two objects can be *equal* (same value) without being *identical* (the same object).

```python
a = [1, 2]
b = [1, 2]
c = a
print(a == b, a is b)
print(a == c, a is c)
```

```output
True False
True True
```

`==` compares values; `is` compares identity; `id(x)` shows the identity as a number. Identity matters with mutable objects: changing `c` changes `a`, because they're the same object.
