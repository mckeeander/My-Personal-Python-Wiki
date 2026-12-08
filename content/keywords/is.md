---
title: is
summary: Tests identity: whether two names refer to the very same object.
signature: a is b
related: [None, id(), in, not]
status: draft
---
`==` asks "are these equal?". `is` asks "are these the **same object**?". Two lists can be equal without being the same list.

```python
a = [1, 2]
b = a
c = [1, 2]
print(a == c, a is c)
print(a is b)
```

```output
True False
True
```

`a is b` is `True` because `b = a` didn't copy anything; both names point at one list.

## Use `is` for `None`

The main everyday use is checking for `None` (and `True`/`False` when you mean exactly those objects).

```python
result = None
print(result is None)
print(result is not None)
```

```output
True
False
```

## Gotcha: don't use `is` for numbers or strings

Python caches some small integers and short strings, so `is` sometimes *seems* to work on them. It isn't reliable; always compare values with `==`.

```python
x = 1000
y = int("1000")
print(x == y, x is y)
```

```output
True False
```

`x is y` is literally `id(x) == id(y)`; see [[id()]].
