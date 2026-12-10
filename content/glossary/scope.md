---
title: scope
summary: The part of a program where a name can be seen and used.
aliases: [scopes, local scope, global scope]
related: [namespace, global, nonlocal, variable]
status: draft
---
A name's **scope** is where in the code it can be seen. A variable created inside a function is *local*: it only exists while that function runs, and code outside can't see it.

```python
message = "global"

def show():
    message = "local"
    print(message)

show()
print(message)
```

```output
local
global
```

The two `message`s are different variables in different scopes. When Python looks up a name, it searches in **LEGB** order:

1. **L**ocal: the current function
2. **E**nclosing: any functions around it
3. **G**lobal: the module's top level
4. **B**uilt-in: names like `len` and `print`

To *assign* to an outer name from inside a function, use `global` or `nonlocal`.
