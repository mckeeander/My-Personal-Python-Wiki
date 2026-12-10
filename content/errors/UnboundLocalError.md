---
title: UnboundLocalError
summary: Raised when a function reads a local variable before assigning it, often because of an outer variable with the same name.
parent: NameError
related: [scope, global, nonlocal, NameError]
status: draft
---
When a function **assigns** to a name anywhere, that name is local for the whole function. Reading it before the assignment raises `UnboundLocalError`, even if a global with the same name exists.

```python
count = 0

def add_one():
    count = count + 1
    return count

add_one()
```

```output
Traceback (most recent call last):
  File "<string>", line 7, in <module>
  File "<string>", line 4, in add_one
UnboundLocalError: cannot access local variable 'count' where it is not associated with a value
```

## How to fix it

- Best: pass the value in and return the result: `def add_one(count): return count + 1`.
- If you really mean the module's variable, declare `global count`.
- For a variable in an enclosing function, declare `nonlocal count`.

It also happens when a variable is only assigned inside an `if` branch that didn't run.
