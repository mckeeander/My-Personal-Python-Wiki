---
title: ImportError
summary: Raised when an import fails, most often because a name doesn't exist in the module.
parent: Exception
related: [import, from, ModuleNotFoundError]
status: draft
---
`ImportError` means the module was found but the import still failed. The everyday case is `from module import name` where `name` isn't in that module.

```python
from math import squareroot
```

```output
Traceback (most recent call last):
  File "<string>", line 1, in <module>
ImportError: cannot import name 'squareroot' from 'math' (...)
```

The part in brackets is where Python found the module; it differs from computer to computer. The fix here is `from math import sqrt`.

## Circular imports

If `a.py` imports `b.py` and `b.py` imports `a.py`, one of them may run before the other has finished defining its names, giving "cannot import name ... (most likely due to a circular import)". Fix it by moving the shared code into a third module, or importing inside the function that needs it.

When the module itself can't be found, you get its subclass [[ModuleNotFoundError]].
