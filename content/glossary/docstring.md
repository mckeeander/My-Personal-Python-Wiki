---
title: docstring
summary: A string written as the first statement of a function, class or module, used as its documentation.
aliases: [docstrings]
related: [help(), function, class]
status: draft
---
A **docstring** is a string literal placed first inside a function, class or module. Python stores it as `__doc__`, and [[help()]] displays it.

```python
def bmi(weight_kg, height_m):
    """Return body mass index from weight (kg) and height (m)."""
    return weight_kg / height_m ** 2

print(bmi.__doc__)
```

```output
Return body mass index from weight (kg) and height (m).
```

Convention: triple double quotes, a one-line summary, and for longer docstrings a blank line followed by details about arguments and return values. Unlike `#` comments, docstrings are kept at runtime, so tools and editors can show them.
