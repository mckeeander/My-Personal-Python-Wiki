---
title: decorator
summary: A function that wraps another function or class, applied with @name above its definition.
aliases: [decorators]
related: [function, classmethod(), property(), staticmethod()]
status: draft
---
A **decorator** takes a function and returns a new function, usually one that adds behaviour around the original. The `@` syntax applies it.

```python
def shout(func):
    def wrapper(*args):
        return func(*args).upper() + "!"
    return wrapper

@shout
def greet(name):
    return f"hello {name}"

print(greet("ana"))
```

```output
HELLO ANA!
```

`@shout` above `def greet` means the same as `greet = shout(greet)`. Built-in decorators you'll see: `@property`, `@classmethod`, `@staticmethod`, `@dataclass` and `@functools.cache`.
