---
title: docstring
summary: A string written as the first statement of a function, class or module, used as its documentation.
aliases: [docstrings]
related: [help(), function, class]
status: draft
---
A **docstring** is a string written first inside a function, class or module. Python stores it as `__doc__`, and [[help()]] shows it.

```python
def bmi(weight_kg, height_m):
    """Return body mass index from weight (kg) and height (m)."""
    return weight_kg / height_m ** 2

print(bmi.__doc__)
```

```output
Return body mass index from weight (kg) and height (m).
```

By convention, use triple double quotes and a one-line summary. Longer docstrings add a blank line, then details about arguments and return values. Unlike `#` comments, docstrings are kept when the code runs, so tools and editors can show them.
