---
title: SystemError
summary: Raised when Python itself hits an internal problem. It means a bug in Python or an extension, not your code.
parent: Exception
related: [RuntimeError, MemoryError]
status: draft
---
`SystemError` means something went wrong inside the interpreter, but it can keep going. Plain Python code shouldn't be able to cause it. When you see one, it usually comes from a C extension library, or it's a real CPython bug that should be reported.

```python
print(issubclass(SystemError, Exception))
```

```output
True
```

Don't raise it yourself, and don't try to work around it in your code. Update the library that causes it.
