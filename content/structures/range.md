---
title: range
summary: An immutable, lazy sequence of evenly spaced integers.
related: [range(), for, list, slice()]
order: 06
status: draft
---
A `range` represents numbers from a start up to (but not including) a stop, by a step. It doesn't store the numbers. It works them out when needed, so even a huge range uses very little memory. See [[range()]] for how to make one.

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

Most lazy objects (like `map` or a generator) can only be looped over once. A range supports `len`, indexing, slicing, `in`, `count` and `index`, and you can loop over it as many times as you like.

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

A range of a billion numbers takes less than 100 bytes. A list of them would need gigabytes.

## Methods and attributes

### range.start

The first number (default 0).

```python
print(range(10).start, range(2, 10).start)
```

```output
0 2
```

### range.stop

The number the range stops **before**.

```python
print(range(2, 10).stop)
```

```output
10
```

### range.step

The gap between numbers (default 1).

```python
print(range(0, 10, 3).step)
```

```output
3
```

### range.count()

How many times a value appears: `1` or `0`, since a range never repeats.

```python
print(range(10).count(3), range(10).count(30))
```

```output
1 0
```

### range.index()

The position of a value, worked out by arithmetic instead of searching. Raises `ValueError` if it's not in the range.

```python
print(range(0, 100, 5).index(35))
```

```output
7
```

