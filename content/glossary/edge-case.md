---
title: edge case
summary: An unusual input at the limits of what code handles, like an empty list or zero.
aliases: [edge cases, corner case]
related: [Testing]
status: draft
---
An **edge case** is an input at the edge of what your code expects: an empty list, a zero, a negative number, a very long string, a missing file. Code often works for normal inputs and breaks on these.

```python
def average(nums):
    if not nums:
        return None
    return sum(nums) / len(nums)

print(average([2, 4]), average([]))
```

```output
3.0 None
```

Without the check, `average([])` would raise `ZeroDivisionError`. Good tests always try the edge cases. See [[Testing]].
