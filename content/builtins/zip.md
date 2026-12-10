---
title: zip()
summary: Pairs up items from several iterables, one from each, until the shortest runs out.
signature: zip(*iterables, strict=False)
related: [enumerate, map(), for, dict]
status: draft
---
`zip()` takes two or more iterables and gives back tuples: the first items together, then the second items, and so on.

```python
names = ["Ana", "Ben", "Cal"]
ages = [31, 27, 45]

for name, age in zip(names, ages):
    print(f"{name} is {age}")
```

```output
Ana is 31
Ben is 27
Cal is 45
```

## It's lazy

`zip()` returns an iterator, not a list. Nothing is paired until you loop over it or wrap it in `list()`.

```python
pairs = zip("ab", [1, 2])
print(pairs)
print(list(pairs))
print(list(pairs))
```

```output
<zip object at 0x...>
[('a', 1), ('b', 2)]
[]
```

The second `list(pairs)` is empty because an iterator can only be used once.

> **Note:** the `0x...` part is a memory address that changes every run. In an output block, `...` matches anything, so the checker still passes.

## Uneven lengths

By default, `zip()` stops at the shortest iterable and drops the rest without warning. To get an error instead, pass `strict=True` (Python 3.10+).

```python
print(list(zip([1, 2, 3], "ab")))
print(list(zip([1, 2, 3], "ab", strict=True)))
```

```output
[(1, 'a'), (2, 'b')]
Traceback (most recent call last):
  File "<string>", line 2, in <module>
ValueError: zip() argument 2 is shorter than argument 1
```

## Building a dict

Zip keys with values and pass the result to `dict()`:

```python
print(dict(zip(["x", "y"], [10, 20])))
```

```output
{'x': 10, 'y': 20}
```
