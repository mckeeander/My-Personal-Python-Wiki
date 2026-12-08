---
title: Encapsulation & properties
summary: Hiding an object's internals with _names and controlling attribute access with @property.
order: 19
aliases: [property, private attributes, getters and setters, name mangling]
related: [Classes, property(), attribute, Descriptors & class creation]
status: draft
---
Encapsulation means an object manages its own data, so outside code doesn't depend on (or break) how it's stored inside.

## Python's privacy is a convention

Python has no truly private attributes. Instead:

- **`_name`** (one underscore) means "internal, please don't touch". Nothing stops you; it's a signal to other programmers.
- **`__name`** (two underscores) triggers *name mangling*: Python renames it to `_ClassName__name` so subclasses don't clash with it by accident.

```python
class Account:
    def __init__(self):
        self._balance = 0
        self.__pin = 1234

a = Account()
print(a._balance)
print(a._Account__pin)
print(hasattr(a, "__pin"))
```

```output
0
1234
False
```

"We're all consenting adults here" is the Python attitude: mark things clearly, and trust people to respect it.

## `@property`: attributes with rules

A [[property()]] looks like an attribute from outside but runs a method. That lets you add checks or computed values **without changing how callers use the class**.

```python
class Thermostat:
    def __init__(self, celsius):
        self.celsius = celsius

    @property
    def celsius(self):
        return self._celsius

    @celsius.setter
    def celsius(self, value):
        if value < -273.15:
            raise ValueError("below absolute zero")
        self._celsius = value

    @property
    def fahrenheit(self):
        return self._celsius * 9 / 5 + 32

t = Thermostat(20)
t.celsius = 25
print(t.celsius, t.fahrenheit)
try:
    t.celsius = -300
except ValueError as err:
    print(err)
```

```output
25 77.0
below absolute zero
```

- `fahrenheit` has no setter, so it's **read-only**: `t.fahrenheit = 5` raises [[AttributeError]].
- Even `__init__` goes through the setter, so the check can't be skipped.

## Don't write getters and setters by default

In Java you'd write `get_x()` / `set_x()` for everything "just in case". In Python, start with a plain attribute. If you later need a rule, turn it into a property, and no calling code has to change.
