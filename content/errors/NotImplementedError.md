---
title: NotImplementedError
summary: Raised by a method that subclasses are supposed to write themselves.
parent: RuntimeError
related: [NotImplemented, class, RuntimeError]
status: draft
---
A base class can define a method that only exists to be overridden. When the method raises `NotImplementedError`, forgetting to override it becomes a clear error.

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

The `abc` module's `@abstractmethod` is stricter: it stops you from even *creating* a `Circle` until `area` exists.

Don't confuse it with [[NotImplemented]], the value that operator methods **return**.
