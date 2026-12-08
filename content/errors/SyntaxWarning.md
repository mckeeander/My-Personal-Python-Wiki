---
title: SyntaxWarning
summary: Warns about code that is valid but almost certainly a mistake.
parent: Warning
related: [SyntaxError, is, Warning]
status: draft
---
Python compiles it, but asks "did you really mean that?". A classic: using `is` to compare with a literal.

```python
import warnings
with warnings.catch_warnings(record=True) as caught:
    warnings.simplefilter("always")
    compile("x = 5\nprint(x is 5)", "<demo>", "exec")
print(caught[0].message)
```

```output
"is" with 'int' literal. Did you mean "=="?
```

Another frequent one is an invalid escape in a normal string, like `"C:\data"` (`\d` isn't an escape). Use a raw string `r"C:\data"`.

Since the warning happens at compile time, the examples here use `compile()` to trigger it on purpose.
