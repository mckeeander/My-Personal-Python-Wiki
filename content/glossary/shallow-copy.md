---
title: shallow copy
summary: A new container holding the same items as the original. Nested objects are shared, not copied.
aliases: [deep copy, copy]
related: [list, dict, mutable, identity]
status: draft
---
A **shallow copy** makes a new outer container, but its items are the *same objects* as in the original. A **deep copy** copies everything, all the way down.

```python
import copy

grid = [[1, 2], [3, 4]]
shallow = grid.copy()
deep = copy.deepcopy(grid)

grid[0].append(99)
print(shallow)
print(deep)
print(shallow is grid, shallow[0] is grid[0])
```

```output
[[1, 2, 99], [3, 4]]
[[1, 2], [3, 4]]
False True
```

The shallow copy is a new list, but its inner lists are shared, so the change shows up. Shallow copies come from `list.copy()`, `dict.copy()`, `list(x)`, `dict(x)`, `x[:]` and `copy.copy()`. Use `copy.deepcopy()` when nested data must be fully independent.
