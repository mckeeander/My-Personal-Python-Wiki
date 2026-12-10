---
title: tuple
summary: An ordered sequence that can't change, written with commas (and usually parentheses).
aliases: [tuples]
related: [list, tuple(), namedtuple, hashable]
order: 02
status: draft
---
A tuple is like a list that can't change after it's made. Use it for a fixed group of values that belong together: a point `(x, y)`, an RGB colour, or a database row.

```python
point = (3, 4)
rgb = 74, 222, 128
print(point[0], rgb[-1])
print(len(rgb), 222 in rgb)
```

```output
3 128
3 True
```

The **commas** make a tuple. The parentheses only group. A one-item tuple needs a trailing comma: `(5,)`.

## Unpacking

Tuples are good for unpacking: assigning each item to its own name in one line.

```python
name, age = ("Ana", 31)
print(name, age)

a, b = 1, 2
a, b = b, a
print(a, b)

first, *rest = (1, 2, 3, 4)
print(first, rest)
```

```output
Ana 31
2 1
1 [2, 3, 4]
```

`a, b = b, a` swaps two variables without a temporary one.

## Methods

Tuples can't change, so they only have two methods.

### tuple.count()

Returns how many items equal `x`.

```python
print(("a", "b", "a").count("a"))
```

```output
2
```

### tuple.index()

`index(x, start=0, end=len)` returns the position of the first `x`. It raises `ValueError` if `x` is missing.

```python
print(("a", "b", "a").index("b"))
```

```output
1
```

## Tuple or list?

| | tuple | list |
|---|---|---|
| Can change | no | yes |
| Hashable (dict key, set item) | yes, if its items are | no |
| Typical use | fixed record of different things | collection of similar things |

## Gotcha: immutable, but not frozen all the way down

A tuple can't be changed, but a mutable object *inside* it can.

```python
t = ([1], 2)
t[0].append(99)
print(t)
```

```output
([1, 99], 2)
```
