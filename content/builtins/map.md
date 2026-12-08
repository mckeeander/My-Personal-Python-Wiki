---
title: map()
summary: Applies a function to every item of an iterable and gives back the results, lazily.
signature: map(function, iterable, *iterables)
related: [filter(), zip(), list()]
status: draft
---
`map(f, items)` calls `f` on each item. It returns a lazy iterator, so nothing happens until you loop over it or wrap it in `list()`.

```python
print(list(map(str.upper, ["a", "b", "c"])))
print(list(map(int, ["1", "2", "3"])))
print(list(map(len, ["ox", "bear"])))
```

```output
['A', 'B', 'C']
[1, 2, 3]
[2, 4]
```

Notice there are no `()` after `str.upper` or `int`: you pass the function itself, and `map` calls it.

## Several iterables at once

With more iterables, the function gets one item from each, like [[zip()]].

```python
print(list(map(pow, [2, 3, 4], [2, 2, 2])))
print(list(map(lambda a, b: a + b, [1, 2], [10, 20])))
```

```output
[4, 9, 16]
[11, 22]
```

## Common trick: parsing a line of numbers

```python
line = "3 14 15 92"
nums = list(map(int, line.split()))
print(nums, sum(nums))
```

```output
[3, 14, 15, 92] 124
```

## `map()` or a comprehension?

`[f(x) for x in items]` does the same thing. `map` is neat with an existing function (`map(int, ...)`); a comprehension is clearer when you'd need a `lambda`.
