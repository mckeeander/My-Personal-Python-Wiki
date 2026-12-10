---
title: SyntaxWarning
summary: Warns about code that's valid but almost certainly a mistake.
parent: Warning
related: [SyntaxError, is, Warning]
status: draft
---
Python compiles the code, but warns that you probably didn't mean it. A common example is using `is` to compare with a literal.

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

Another common one is an invalid escape in a normal string, like `"C:\data"` (`\d` isn't an escape). Use a raw string: `r"C:\data"`.

The warning happens when the code is compiled, so the examples here use `compile()` to trigger it on purpose.
