---
title: property()
summary: Makes a method look like a plain attribute, so reading or setting it runs your code.
signature: @property
related: [classmethod(), staticmethod(), getattr(), setattr()]
status: draft
---
`@property` lets you write `obj.area` instead of `obj.area()`, while still working out the value each time. When you add a *setter*, you can also check or change values when someone assigns to it.

```python
class Rectangle:
    def __init__(self, width, height):
        self.width = width
        self.height = height

    @property
    def area(self):
        return self.width * self.height

r = Rectangle(3, 4)
print(r.area)
r.width = 10
print(r.area)
```

```output
12
40
```

`area` always matches the current width and height, because it's worked out when you read it.

## Adding a setter for validation

```python
class Thermostat:
    def __init__(self):
        self._temp = 20

    @property
    def temp(self):
        return self._temp

    @temp.setter
    def temp(self, value):
        if not 5 <= value <= 30:
            raise ValueError("temperature must be 5-30")
        self._temp = value

t = Thermostat()
t.temp = 25
print(t.temp)
t.temp = 99
```

```output
25
Traceback (most recent call last):
  File "<string>", line 18, in <module>
  File "<string>", line 12, in temp
ValueError: temperature must be 5-30
```

The real value is stored in `_temp`. The leading underscore is a convention that means "internal, please don't touch".

## Why bother?

You can start with a plain attribute and switch to a property later without changing any code that uses the class. So in Python you don't need `get_x()`/`set_x()` methods "just in case".
