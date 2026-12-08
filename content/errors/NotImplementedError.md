---
title: NotImplementedError
summary: Raised by a method that subclasses are supposed to write themselves.
parent: RuntimeError
related: [NotImplemented, class, RuntimeError]
status: draft
---
A base class can define a method that only exists to be overridden. Raising `NotImplementedError` in it makes forgetting to override it a loud error.

```python
class Shape:
    def area(self):
        raise NotImplementedError("subclasses must define area()")

class Square(Shape):
    def __init__(self, side):
        self.side = side
    def area(self):
        return self.side ** 2

class Circle(Shape):
    pass

print(Square(3).area())
Circle().area()
```

```output
9
Traceback (most recent call last):
  File "<string>", line 15, in <module>
  File "<string>", line 3, in area
NotImplementedError: subclasses must define area()
```

The `abc` module's `@abstractmethod` is the stricter version: it stops you even *creating* a `Circle` until `area` exists.

Don't mix it up with [[NotImplemented]], the value operator methods **return**.
