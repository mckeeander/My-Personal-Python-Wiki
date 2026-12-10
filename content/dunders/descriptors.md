---
title: Descriptors & class creation
summary: __get__, __set__ and __set_name__ (how property works), plus __init_subclass__ and __class_getitem__.
order: 09
aliases: [descriptor, __get__, __set__, __set_name__, __init_subclass__, __class_getitem__]
related: [property(), Encapsulation & properties, Classes, Inheritance]
status: draft
---
This is the most advanced dunder page. Skim it now, and come back once [[Classes]] and [[Encapsulation & properties]] feel comfortable.

## Descriptors

A *descriptor* is an object stored on a **class** that controls what happens when an attribute with its name is read or set on an **instance**. `property`, `classmethod`, `staticmethod` and even ordinary methods are all descriptors.

### object.__get__()

Called when the attribute is read: `instance.attr` becomes `descriptor.__get__(instance, owner_class)`.

### object.__set__()

Called when the attribute is assigned: `instance.attr = v` becomes `descriptor.__set__(instance, v)`.

### object.__set_name__()

Called once when the class is created. It tells the descriptor the name it was given. Together, these make reusable validation:

```python
class Positive:
    def __set_name__(self, owner, name):
        self.name = "_" + name
    def __get__(self, obj, owner):
        if obj is None:
            return self
        return getattr(obj, self.name)
    def __set__(self, obj, value):
        if value <= 0:
            raise ValueError(f"{self.name[1:]} must be positive, got {value}")
        setattr(obj, self.name, value)

class Product:
    price = Positive()
    stock = Positive()
    def __init__(self, price, stock):
        self.price = price
        self.stock = stock

p = Product(9.99, 3)
print(p.price, p.stock)
try:
    p.stock = -1
except ValueError as err:
    print(err)
```

```output
9.99 3
stock must be positive, got -1
```

One `Positive` class protects any number of attributes. With `@property`, you'd write a getter and setter for each one.

## Customising class creation

### object.__init_subclass__()

A classmethod on a parent that runs every time a **subclass** is defined. It's useful for registering plugins automatically:

```python
class Plugin:
    registry = {}
    def __init_subclass__(cls, name, **kwargs):
        super().__init_subclass__(**kwargs)
        Plugin.registry[name] = cls

class CsvExport(Plugin, name="csv"):
    pass

class JsonExport(Plugin, name="json"):
    pass

print(Plugin.registry)
```

```output
{'csv': <class '__main__.CsvExport'>, 'json': <class '__main__.JsonExport'>}
```

### object.__class_getitem__()

Called for `ClassName[something]`. It's what makes `list[int]` work in [[Type hints]]:

```python
print(list[int], dict[str, float])

class Box:
    def __class_getitem__(cls, item):
        return f"Box of {item.__name__}"

print(Box[int])
```

```output
list[int] dict[str, float]
Box of int
```

In real code, inherit from `typing.Generic` (or use the 3.12 `class Box[T]:` syntax) instead of writing it yourself.
