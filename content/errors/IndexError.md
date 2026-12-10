---
title: IndexError
summary: Raised when a sequence index is out of range, like item 5 of a 3-item list.
parent: LookupError
related: [index, len(), list, KeyError]
status: draft
---
Valid indexes for a sequence of length `n` run from `0` to `n - 1` (or `-n` to `-1`). Anything else raises `IndexError`.

```python
letters = ["a", "b", "c"]
print(letters[2], letters[-3])
print(letters[3])
```

```output
c a
Traceback (most recent call last):
  File "<string>", line 3, in <module>
IndexError: list index out of range
```

## Common causes

- **Off by one:** using `len(items)` as an index, or `range(len(items) + 1)`.
- **Empty list:** `items[0]` or `items.pop()` when `items` is `[]`.
- **Changing a list while looping over its indexes.**

```python
items = []
print(items[0] if items else "empty")
print(items[:1])
```

```output
empty
[]
```

Slicing never raises `IndexError`, so `items[:1]` gives "the first item, if there is one" as a list. Looping directly (`for item in items`) avoids indexes completely.
