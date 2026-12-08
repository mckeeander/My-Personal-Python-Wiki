---
title: SystemError
summary: Raised when Python itself hits an internal problem. It means a bug in Python or an extension, not your code.
parent: Exception
related: [RuntimeError, MemoryError]
status: draft
---
`SystemError` says "something went wrong inside the interpreter, but it can keep going". Plain Python code shouldn't be able to cause it. If you see one, it usually comes from a C extension library, or it's a genuine CPython bug worth reporting.

```python
print(issubclass(SystemError, Exception))
```

```output
True
```

Don't raise it yourself, and don't try to work around it in code: update the library that triggers it.
