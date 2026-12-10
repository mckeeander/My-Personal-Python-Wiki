---
title: PythonFinalizationError
summary: Raised when an operation isn't allowed because Python is shutting down.
since: 3.13
parent: RuntimeError
related: [RuntimeError, SystemExit]
status: draft
---
While the interpreter is shutting down ("finalizing"), some things aren't possible any more, like starting a new thread or a subprocess. Since 3.13, trying them raises `PythonFinalizationError`. Earlier versions used a plain `RuntimeError`.

```python
print(issubclass(PythonFinalizationError, RuntimeError))
```

```output
True
```

You'd usually only hit it from code that runs during shutdown, like `__del__` methods or `atexit` handlers that try to start new work. Do clean-up there, not new tasks.
