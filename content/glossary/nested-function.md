---
title: nested function
summary: A function defined inside another function.
aliases: [nested functions, inner function, inner functions]
related: [Closures, Decorators]
status: draft
---
A **nested function** is defined inside another function's body. It can read the outer function's variables, and only exists inside that function unless it's returned.

```python
def outer():
    greeting = "hi"
    def inner():
        return greeting + "!"
    return inner()

print(outer())
```

```output
hi!
```

Nested functions are how [[Closures]] and most [[Decorators]] are written.
