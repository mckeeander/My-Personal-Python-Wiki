---
title: ImportWarning
summary: Warns about likely mistakes in the import system. Hidden by default.
parent: Warning
related: [import, ModuleNotFoundError, Warning]
status: draft
---
Raised by the import machinery for things like a misconfigured import hook. It's ignored by default and almost only matters to people writing custom importers.

```python
print(issubclass(ImportWarning, Warning))
```

```output
True
```

For everyday import problems, see [[ModuleNotFoundError]] and [[ImportError]].
