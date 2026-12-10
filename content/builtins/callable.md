---
title: callable()
summary: Returns True if you can call the object with (), like a function or a class.
signature: callable(object)
related: [type(), isinstance(), hasattr()]
status: draft
---
`callable()` checks whether putting `()` after something would work. Functions, methods, classes and objects with a `__call__` method are callable. Numbers, strings and lists aren't.

```python
def greet():
    return "hi"

print(callable(greet))
print(callable(greet()))
print(callable(len), callable(int))
print(callable(42))
```

```output
True
False
True True
False
```

`greet` is the function itself, so it's callable. `greet()` is what it returned, the string `"hi"`, which isn't callable.

## Objects you can call

A class that defines `__call__` makes instances that act like functions.

```python
class Multiplier:
    def __init__(self, n):
        self.n = n
    def __call__(self, x):
        return x * self.n

triple = Multiplier(3)
print(callable(triple), triple(5))
```

```output
True 15
```
