---
title: ImportError
summary: Raised when an import fails, most often because a name doesn't exist in the module.
parent: Exception
related: [import, from, ModuleNotFoundError]
status: draft
---
`ImportError` means Python found the module, but the import still failed. The everyday case is `from module import name` when `name` isn't in that module.

```python
from math import squareroot
```

```output
Traceback (most recent call last):
  File "<string>", line 1, in <module>
ImportError: cannot import name 'squareroot' from 'math' (...)
```

The part in brackets is where Python found the module. It's different on each computer. The fix here is `from math import sqrt`.

## Circular imports

When `a.py` imports `b.py` and `b.py` imports `a.py`, one of them may run before the other has finished defining its names. You get "cannot import name ... (most likely due to a circular import)". To fix it, move the shared code into a third module, or import inside the function that needs it.

When the module itself can't be found, you get its subclass [[ModuleNotFoundError]].
