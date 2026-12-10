---
title: bytecode
summary: The simple instructions Python compiles your code into before running it.
aliases: [byte code, .pyc, __pycache__]
related: [interpreter, virtual machine]
status: draft
---
Before running your code, Python turns it into **bytecode**: a list of small, simple instructions for the Python [[virtual machine]]. It saves the bytecode for imported modules in `__pycache__` folders as `.pyc` files, so the next import is faster.

You never need to write it, but the `dis` module shows it. Here are the instructions for `x + 1`:

```python
import dis
for ins in dis.get_instructions("x + 1"):
    print(ins.opname)
```

```output
RESUME
LOAD_NAME
LOAD_CONST
BINARY_OP
RETURN_VALUE
```

The names can change between Python versions.
