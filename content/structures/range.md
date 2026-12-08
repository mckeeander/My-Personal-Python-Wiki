---
title: range
summary: An immutable, lazy sequence of evenly spaced integers.
related: [range(), for, list, slice()]
order: 06
status: draft
---
A `range` represents numbers from a start up to (not including) a stop, by a step. It doesn't store the numbers: it calculates them as needed, so even huge ranges are tiny in memory. See [[range()]] for how to create one.

```python
r = range(0, 50, 10)
print(r)
print(list(r))
print(len(r), r[2], r[-1])
print(30 in r, 35 in r)
```

```output
range(0, 50, 10)
[0, 10, 20, 30, 40]
5 20 40
True False
```

## It's a real sequence

Unlike most lazy objects (like `map` or a generator), a range supports `len`, indexing, slicing, `in`, `count` and `index`, and can be looped over again and again.

```python
r = range(10)
print(r[2:8:2])
print(list(r) == list(r))
print(r.index(7))
```

```output
range(2, 8, 2)
True
7
```

## Memory

```python
import sys
print(sys.getsizeof(range(10 ** 9)) < 100)
```

```output
True
```

A billion-number range takes less than 100 bytes; a list of them would need gigabytes.
