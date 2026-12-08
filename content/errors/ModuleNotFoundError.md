---
title: ModuleNotFoundError
summary: Raised when import can't find the module at all.
since: 3.6
parent: ImportError
related: [import, ImportError, package]
status: draft
---
```python
import pandass
```

```output
Traceback (most recent call last):
  File "<string>", line 1, in <module>
ModuleNotFoundError: No module named 'pandass'
```

## Common causes

| Cause | Fix |
|---|---|
| typo in the name | check the spelling |
| a third-party package isn't installed | `python -m pip install name` |
| installed into a *different* Python or virtual environment | run pip with the same Python: `python -m pip ...` |
| the install name differs from the import name | e.g. `pip install pillow`, then `import PIL` |
| your own file isn't on the path | run from the project folder, or fix the package layout |

Using `python -m pip` instead of plain `pip` guarantees you install into the Python you're actually running.
