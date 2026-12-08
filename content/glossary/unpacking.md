---
title: unpacking
summary: Assigning the items of an iterable to several names at once, or spreading them into a call with *.
aliases: [unpack, tuple unpacking]
related: [tuple, argument, for]
status: draft
---
**Unpacking** splits a collection into separate names in one step.

```python
x, y = (3, 4)
first, *middle, last = [1, 2, 3, 4, 5]
for name, age in [("Ana", 31), ("Ben", 27)]:
    print(name, age)
print(x, y, first, middle, last)
```

```output
Ana 31
Ben 27
3 4 1 [2, 3, 4] 5
```

A starred name collects "everything else" into a list.

## Spreading into calls and literals

`*` spreads an iterable into separate arguments or items; `**` spreads a dict into keyword arguments or a new dict.

```python
nums = [3, 1, 2]
print(*nums)
print(max(*nums))
print([0, *nums, 9])
opts = {"sep": "-"}
print("a", "b", **opts)
print({**{"x": 1}, "y": 2})
```

```output
3 1 2
3
[0, 3, 1, 2, 9]
a-b
{'x': 1, 'y': 2}
```

The number of names must match: `a, b = [1, 2, 3]` raises `ValueError: too many values to unpack`.
