---
title: PythonFinalizationError
summary: Raised when an operation isn't allowed because Python is shutting down.
since: 3.13
parent: RuntimeError
related: [RuntimeError, SystemExit]
status: draft
---
While the interpreter is shutting down ("finalizing"), some things are no longer possible, such as starting a new thread or a subprocess. Since 3.13 those attempts raise `PythonFinalizationError` (earlier versions used a plain `RuntimeError`).

```python
print(issubclass(PythonFinalizationError, RuntimeError))
```

```output
True
```

You'd typically only hit it from code that runs during shutdown, like `__del__` methods or `atexit` handlers that try to start new work. Do clean-up there, not new tasks.
