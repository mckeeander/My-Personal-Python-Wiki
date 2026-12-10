---
title: local variable
summary: A variable assigned inside a function. It only exists while that call runs.
aliases: [local variables]
related: [Scope, global variable]
status: draft
---
A **local variable** is created when a function assigns to a name. It only exists while that call is running, and code outside the function can't see it. Each call gets fresh local variables.

```python
def greet():
    message = "hi"
    return message

print(greet())
print("message" in globals())
```

```output
hi
False
```

[[locals()]] shows a function's local variables. See [[Scope]].
