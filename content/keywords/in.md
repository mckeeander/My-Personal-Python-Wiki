---
title: in
summary: Tests membership (x in container), and separates the loop variable from what you loop over in for loops.
signature: x in container
related: [for, not, is, set()]
status: draft
---
`in` has two jobs:

## 1. Membership test

`x in container` is `True` if `x` is one of the items.

```python
print(3 in [1, 2, 3])
print("cat" in "concatenate")
print("Ana" in {"Ana": 31})
print(5 not in range(5))
```

```output
True
True
True
True
```

- For strings it checks for a **substring**.
- For dicts it checks the **keys** (use `x in d.values()` for values).

## 2. Part of a `for` loop

In `for item in items:`, `in` separates the loop variable from what you're looping over.

```python
for ch in "hey":
    print(ch)
```

```output
h
e
y
```

## Speed: lists vs sets

`in` on a list or tuple checks items one by one, so it gets slower as the list grows. On a set or dict it's almost instant at any size. If you check membership a lot, convert to a set first.

```python
allowed = {"red", "green", "blue"}
print("green" in allowed)
```

```output
True
```

Your own classes can support `in` by defining `__contains__`.
