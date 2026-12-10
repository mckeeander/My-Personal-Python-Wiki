---
title: list()
summary: Makes a new list, either empty or from the items of any iterable.
signature: list(iterable=())
related: [list, tuple(), sorted(), range()]
status: draft
---
`list()` collects the items of any iterable into a new [[list]]. Use it to see what's inside lazy objects like `range`, `zip` or `map`.

```python
print(list("abc"))
print(list(range(5)))
print(list({"x": 1, "y": 2}))
print(list())
```

```output
['a', 'b', 'c']
[0, 1, 2, 3, 4]
['x', 'y']
[]
```

A dict gives its **keys**. For the values or pairs, use `list(d.values())` or `list(d.items())`.

## Making a copy

`list(other)` makes a new list with the same items, so changing one doesn't affect the other. The items themselves are shared, so this is a *shallow* copy.

```python
a = [1, 2]
b = list(a)
b.append(3)
print(a, b)
```

```output
[1, 2] [1, 2, 3]
```

## Gotcha: `list("text")` splits into letters

To split a sentence into words, use `.split()`.

```python
print(list("hi there"))
print("hi there".split())
```

```output
['h', 'i', ' ', 't', 'h', 'e', 'r', 'e']
['hi', 'there']
```

See [[list]] for everything you can do with a list once you have one.
