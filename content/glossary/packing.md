---
title: packing
summary: Collecting several values into one tuple, list or dict, like a, b = 1, 2 or *args.
aliases: [pack, tuple packing]
related: [unpacking, "*args and **kwargs"]
status: draft
---
**Packing** is the opposite of [[unpacking]]: several values are collected into one container. Writing `point = 3, 4` packs two values into a tuple. A starred name packs the leftovers into a list, and `*args` packs extra arguments into a tuple.

```python
first, *rest = [1, 2, 3, 4]
print(first, rest)

def total(*nums):
    return sum(nums)

print(total(1, 2, 3))
```

```output
1 [2, 3, 4]
6
```

See [[*args and **kwargs]].
