---
title: Warning
summary: The base class for warnings: messages about possible problems that don't stop the program.
parent: Exception
related: [UserWarning, DeprecationWarning, Exception]
status: draft
---
A warning means the code works, but there's something you should know. By default, Python prints it to stderr and carries on. Warnings are classes in the exception tree, so they can be filtered, recorded, or **turned into real errors**.

```python
import warnings

def old_add(a, b):
    warnings.warn("old_add() is deprecated, use +", DeprecationWarning, stacklevel=2)
    return a + b

with warnings.catch_warnings(record=True) as caught:
    warnings.simplefilter("always")
    print(old_add(2, 3))
print(caught[0].category.__name__, "-", caught[0].message)
```

```output
5
DeprecationWarning - old_add() is deprecated, use +
```

`stacklevel=2` points at the line that *called* `old_add`, which is the line the user needs to change.

## Warnings as errors

The `"error"` filter raises warnings like exceptions. This is useful in tests, so nothing gets ignored:

```python
import warnings
warnings.simplefilter("error")
try:
    warnings.warn("careful!")
except UserWarning as err:
    print("caught:", err)
```

```output
caught: careful!
```

From the command line: `python -W error script.py`.

## The warning family

| Class | Meant for |
|---|---|
| [[UserWarning]] | the default for `warnings.warn()` |
| [[DeprecationWarning]] | features that will be removed (aimed at developers) |
| [[FutureWarning]] | behaviour that will change (aimed at users) |
| [[PendingDeprecationWarning]] | features that will be deprecated later |
| [[SyntaxWarning]] | dubious syntax |
| [[RuntimeWarning]] | dubious runtime behaviour |
| [[ResourceWarning]] | resources that weren't closed |
| [[EncodingWarning]] | `open()` without an encoding |
| [[ImportWarning]], [[UnicodeWarning]], [[BytesWarning]] | rarer cases |
