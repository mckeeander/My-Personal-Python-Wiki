---
title: bool()
summary: Converts a value to True or False using Python's truthiness rules.
signature: bool(object=False, /)
related: [if, all(), any(), int()]
status: draft
---
`bool()` checks whether a value counts as true and returns `True` or `False`. It follows the same rules as `if`: zero, `None` and empty containers are falsy. Almost everything else is truthy.

```python
print(bool(0), bool(42))
print(bool(""), bool("False"))
print(bool([]), bool([0]))
print(bool(None))
```

```output
False True
False True
False True
False
```

`bool("False")` is `True` because it's a non-empty string. To turn the *text* "False" into a boolean, compare it: `text == "True"`.

## `bool` is a kind of `int`

`True` and `False` are really the integers 1 and 0. That's why you can add them up to count matches.

```python
print(True + True)
print(isinstance(True, int))
votes = [True, False, True, True]
print(sum(votes))
```

```output
2
True
3
```

## Your own classes

Python decides truthiness by calling `__bool__`, or `__len__` if there's no `__bool__`. An object with neither is always truthy.
