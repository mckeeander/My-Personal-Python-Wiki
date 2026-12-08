---
title: len()
summary: Returns how many items a container holds.
signature: len(s)
related: [list, str, dict, IndexError]
status: draft
---
`len()` returns the number of items in a sequence (string, list, tuple, range) or a collection (dict, set). It always returns an `int`.

```python
print(len("hello"))
print(len([10, 20, 30]))
print(len({"a": 1, "b": 2}))
print(len(range(0, 100, 10)))
```

```output
5
3
2
10
```

## The last index is `len(x) - 1`

Indexes start at 0, so the last valid index is `len(x) - 1`. Using `len(x)` itself as an index is a classic off-by-one bug.

```python
letters = ["a", "b", "c"]
print(letters[len(letters) - 1])
print(letters[len(letters)])
```

```output
c
Traceback (most recent call last):
  File "<string>", line 3, in <module>
IndexError: list index out of range
```

## Not everything has a length

An iterator or generator doesn't know its length in advance, so `len()` fails on it.

```python
squares = (n * n for n in range(5))
print(len(squares))
```

```output
Traceback (most recent call last):
  File "<string>", line 2, in <module>
TypeError: object of type 'generator' has no len()
```

Your own classes can support `len()` by defining a `__len__` method.
