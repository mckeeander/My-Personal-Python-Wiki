---
title: interpreter
summary: The program that reads and runs your Python code. The standard one is CPython.
aliases: [CPython, Python interpreter]
related: [REPL, module]
status: draft
---
The **interpreter** is the program called `python` that runs Python code. It first compiles your source to *bytecode* (simple instructions, cached in `__pycache__` folders), then runs that bytecode step by step.

```python
import sys, platform
print(platform.python_implementation())
print(sys.version_info[:2] >= (3, 13))
```

```output
CPython
True
```

**CPython**, written in C, is the reference implementation from python.org. Others exist, like PyPy (faster for long-running code) and Pyodide (Python compiled to run in a web browser).
