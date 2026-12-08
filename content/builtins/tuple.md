---
title: tuple()
summary: Makes an immutable sequence from the items of an iterable.
signature: tuple(iterable=())
related: [list(), list, frozenset(), zip()]
status: draft
---
A tuple is like a list that can't be changed once made. `tuple()` builds one from any iterable.

```python
print(tuple([1, 2, 3]))
print(tuple("abc"))
print(tuple())
```

```output
(1, 2, 3)
('a', 'b', 'c')
()
```

## Writing tuples directly

Commas make a tuple, not parentheses. A one-item tuple needs a trailing comma.

```python
point = 3, 4
single = (5,)
not_a_tuple = (5)
print(type(point).__name__, type(single).__name__, type(not_a_tuple).__name__)
```

```output
tuple tuple int
```

## Why use a tuple instead of a list?

- It signals "this is a fixed group", like coordinates or an RGB colour.
- It's hashable (if its items are), so it can be a dict key or set item.
- Functions return several values as a tuple, which you can unpack.

```python
def min_max(nums):
    return min(nums), max(nums)

low, high = min_max([4, 9, 1])
print(low, high)
print({(0, 0): "origin"}[(0, 0)])
```

```output
1 9
origin
```

## Trying to change one

```python
t = (1, 2)
t[0] = 9
```

```output
Traceback (most recent call last):
  File "<string>", line 2, in <module>
TypeError: 'tuple' object does not support item assignment
```
