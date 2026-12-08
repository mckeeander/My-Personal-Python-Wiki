---
title: Decorators
summary: Functions that wrap other functions to add behaviour, applied with the @ syntax.
order: 07
aliases: [decorator, "@"]
related: [decorator, Closures, Higher-order functions, Functions]
status: draft
---
A decorator takes a function and returns a new function, usually one that does something extra before or after calling the original. They're built from two ideas you already know: functions are values, and [[Closures]].

```python
def loud(func):
    def wrapper(*args, **kwargs):
        print("calling", func.__name__)
        result = func(*args, **kwargs)
        print("done")
        return result
    return wrapper

@loud
def add(a, b):
    return a + b

print(add(2, 3))
```

```output
calling add
done
5
```

`@loud` above `def add` is just a shortcut for `add = loud(add)`. After it, the name `add` refers to `wrapper`.

`wrapper` takes `*args, **kwargs` so it can accept whatever arguments the original function takes and pass them straight on; see [[*args and **kwargs]].

## Keep the original's name with `functools.wraps`

Without help, the decorated function forgets its name and [[docstring]]:

```python
import functools

def loud(func):
    @functools.wraps(func)
    def wrapper(*args, **kwargs):
        return func(*args, **kwargs)
    return wrapper

@loud
def add(a, b):
    """Add two numbers."""
    return a + b

print(add.__name__, "-", add.__doc__)
```

```output
add - Add two numbers.
```

Always use `@functools.wraps` in your decorators.

## Decorators with arguments

To pass settings (`@repeat(3)`), add one more layer: a function that **returns** a decorator.

```python
import functools

def repeat(times):
    def decorator(func):
        @functools.wraps(func)
        def wrapper(*args, **kwargs):
            for _ in range(times):
                func(*args, **kwargs)
        return wrapper
    return decorator

@repeat(3)
def cheer():
    print("hip hip!")

cheer()
```

```output
hip hip!
hip hip!
hip hip!
```

## Built-in decorators you'll meet

| Decorator | Does |
|---|---|
| `@property` | makes a method read like an attribute |
| `@classmethod`, `@staticmethod` | methods that take the class, or nothing, instead of `self` |
| `@functools.cache` | remembers results so repeat calls are instant |
| `@dataclass` | writes `__init__`, `__repr__` and `__eq__` for a class |

```python
import functools

@functools.cache
def slow_square(n):
    print("computing", n)
    return n * n

print(slow_square(4), slow_square(4))
```

```output
computing 4
16 16
```
