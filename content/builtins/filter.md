---
title: filter()
summary: Keeps only the items of an iterable for which a function returns a truthy value.
signature: filter(function, iterable)
related: [map(), any(), all(), sorted()]
status: draft
---
`filter()` runs a test function on each item and keeps the items that pass. Like [[map()]], it's lazy: you get an iterator, so wrap it in `list()` to see the results.

```python
def is_even(n):
    return n % 2 == 0

print(list(filter(is_even, range(10))))
print(list(filter(lambda w: len(w) > 3, ["ox", "bear", "cat", "horse"])))
```

```output
[0, 2, 4, 6, 8]
['bear', 'horse']
```

## `filter(None, ...)` removes falsy items

Passing `None` as the function keeps only truthy items. It's a quick way to drop empty strings, zeros and `None`s.

```python
print(list(filter(None, ["a", "", "b", None, 0, "c"])))
```

```output
['a', 'b', 'c']
```

## `filter()` or a comprehension?

A list comprehension does the same job and many Python programmers find it clearer:

```python
nums = range(10)
print([n for n in nums if n % 2 == 0])
```

```output
[0, 2, 4, 6, 8]
```

`filter` reads well when you already have a named function; comprehensions win when you'd need a `lambda`.
