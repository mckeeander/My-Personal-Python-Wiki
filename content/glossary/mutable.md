---
title: mutable
summary: Can be changed in place after it's created. Lists, dicts and sets are mutable.
aliases: [mutability, immutable]
related: [list, hashable]
status: draft
---
A **mutable** object can be changed after it's created without making a new object. An **immutable** one can't. Any "change" builds a new object instead.

| Mutable | Immutable |
|---|---|
| `list`, `dict`, `set`, `bytearray` | `int`, `float`, `str`, `tuple`, `frozenset`, `bytes` |

```python
word = "cat"
upper = word.upper()
print(word, upper)

nums = [1, 2]
nums.append(3)
print(nums)
```

```output
cat CAT
[1, 2, 3]
```

`word.upper()` couldn't change `word`, so it returned a new string. `nums.append()` changed the list itself.

This matters because when two names refer to the same mutable object, a change through one name shows up through the other.
