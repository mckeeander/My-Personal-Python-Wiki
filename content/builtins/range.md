---
title: range()
summary: Makes a lazy sequence of evenly spaced integers, mostly used to loop a set number of times.
signature: range(start, stop, step=1)
related: [for, enumerate(), len(), list()]
status: draft
---
`range()` produces integers from `start` up to, **but not including**, `stop`, going up by `step`. With one argument it starts at 0.

```python
print(list(range(5)))
print(list(range(2, 6)))
print(list(range(0, 20, 5)))
print(list(range(5, 0, -1)))
```

```output
[0, 1, 2, 3, 4]
[2, 3, 4, 5]
[0, 5, 10, 15]
[5, 4, 3, 2, 1]
```

## Why `stop` is excluded

`range(n)` gives exactly `n` numbers, which are exactly the valid indexes of a list of length `n`. Ranges also join up cleanly: `range(0, 5)` then `range(5, 10)`.

## It's lazy, and tiny

A range doesn't store its numbers. It works them out when asked. So a huge range uses almost no memory, and it still supports `len`, indexing, slicing and `in`.

```python
big = range(0, 1_000_000_000, 3)
print(len(big))
print(big[10])
print(999 in big)
print(big[:3])
```

```output
333333334
30
True
range(0, 9, 3)
```

## Gotcha: integers only

```python
range(0, 1, 0.1)
```

```output
Traceback (most recent call last):
  File "<string>", line 1, in <module>
TypeError: 'float' object cannot be interpreted as an integer
```

For decimal steps, loop over integers and divide: `[i / 10 for i in range(10)]`.
