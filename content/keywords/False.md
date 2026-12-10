---
title: False
summary: The boolean value for "no". It's also equal to the integer 0.
related: [True, None, bool(), not]
status: draft
---
`False` is the other boolean value. Comparisons that fail produce it. It's one of Python's falsy values, along with `None`, `0` and empty containers.

```python
print(2 > 3)
print(False == 0)
print(not False)
```

```output
False
True
True
```

## `False` vs falsy

Many values *act* false in an `if` without being `False`. Only `False` itself `is False`.

```python
for value in [False, 0, "", None]:
    print(repr(value), bool(value), value is False)
```

```output
False False True
0 False False
'' False False
None False False
```

## Gotcha: functions that return `False` or `0`

When `0` is a valid answer, `if not result:` can't tell it apart from a failure. Return `None` for "no answer" and check `if result is None:` instead.
