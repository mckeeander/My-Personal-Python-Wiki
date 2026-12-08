---
title: Classes
summary: Bundling data and the functions that work on it into your own types.
order: 17
aliases: [object-oriented programming, OOP, objects]
related: [class, self, instance, method, attribute, Inheritance, dataclass]
status: draft
---
A class is a blueprint for making your own kind of object. Each object made from it (an [[instance]]) has its own data (**attributes**) and shares the class's functions (**methods**).

```python
class Dog:
    species = "canine"

    def __init__(self, name, age):
        self.name = name
        self.age = age

    def describe(self):
        return f"{self.name} is {self.age}"

    def birthday(self):
        self.age += 1

rex = Dog("Rex", 3)
fido = Dog("Fido", 7)
rex.birthday()
print(rex.describe())
print(fido.describe(), fido.species)
```

```output
Rex is 4
Fido is 7 canine
```

## The pieces

- **`__init__`** runs when you create an object. It sets up the starting attributes.
- **`self`** is the object the method was called on. `rex.describe()` is really `Dog.describe(rex)`, so `self` is `rex`. You must write it as the first parameter of every method.
- **Instance attributes** (`self.name`) belong to one object. **Class attributes** (`species`) are shared by all of them.

## Why classes?

They keep data and the code that works on it together. Instead of a dict plus loose functions that must be kept in sync, the object knows how to do its own jobs.

## Make it print nicely

By default, printing an object shows something like `<__main__.Dog object at 0x7f...>`. Define `__repr__` to fix that (see [[Representation]]):

```python
class Point:
    def __init__(self, x, y):
        self.x, self.y = x, y
    def __repr__(self):
        return f"Point({self.x}, {self.y})"
    def __eq__(self, other):
        return (self.x, self.y) == (other.x, other.y)

print(Point(1, 2))
print(Point(1, 2) == Point(1, 2))
```

```output
Point(1, 2)
True
```

## Shortcut: dataclasses

For classes that are mostly data, [[dataclass]] writes `__init__`, `__repr__` and `__eq__` for you:

```python
from dataclasses import dataclass

@dataclass
class Point:
    x: int
    y: int

print(Point(1, 2), Point(1, 2) == Point(1, 2))
```

```output
Point(x=1, y=2) True
```

## `@classmethod` and `@staticmethod`

```python
class Temperature:
    def __init__(self, celsius):
        self.celsius = celsius

    @classmethod
    def from_fahrenheit(cls, f):
        return cls((f - 32) * 5 / 9)

    @staticmethod
    def is_freezing(celsius):
        return celsius <= 0

t = Temperature.from_fahrenheit(212)
print(t.celsius, Temperature.is_freezing(-3))
```

```output
100.0 True
```

A **classmethod** gets the class (`cls`) instead of an instance, and is commonly used for alternative constructors. A **staticmethod** gets neither; it's just a function that lives in the class for organisation.
