---
title: bool()
summary: Converts a value to True or False using Python's truthiness rules.
signature: bool(object=False, /)
related: [if, all(), any(), int()]
status: draft
---
`bool()` asks a value "do you count as true?" and returns `True` or `False`. It follows the same rules as `if`: zero, `None` and empty containers are falsy, almost everything else is truthy.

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

Notice `bool("False")` is `True`: it's a non-empty string. To turn the *text* "False" into a boolean, compare it: `text == "True"`.

## `bool` is a kind of `int`

`True` and `False` are really the integers 1 and 0 in disguise. That's why you can add them up to count matches.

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

Python decides truthiness by calling `__bool__`, or `__len__` if there's no `__bool__`. Objects with neither are always truthy.
