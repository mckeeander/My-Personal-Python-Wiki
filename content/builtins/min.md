---
title: min()
summary: Returns the smallest item in an iterable, or the smallest of several arguments.
signature: min(iterable, *, key=None, default)
related: [max(), sorted(), abs()]
status: draft
---
`min()` is the opposite of [[max()]]: same arguments, same rules, opposite answer.

```python
print(min([3, 9, 2]))
print(min(3, 9, 2))
print(min(["pear", "apple", "fig"]))
```

```output
2
2
apple
```

## key: what to compare by

```python
words = ["pear", "watermelon", "fig"]
print(min(words, key=len))

points = [(3, 4), (1, 1), (0, 5)]
print(min(points, key=lambda p: p[0] ** 2 + p[1] ** 2))
```

```output
fig
(1, 1)
```

The second example finds the point closest to (0, 0).

## Clamping a value

Use `min` and `max` together to keep a number inside a range:

```python
for volume in [-5, 7, 15]:
    print(max(0, min(volume, 10)))
```

```output
0
7
10
```

## Empty iterables

```python
print(min([], default=None))
```

```output
None
```

Without `default`, `min([])` raises `ValueError`.
