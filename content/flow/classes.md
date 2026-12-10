---
title: Classes
summary: Make your own types that bundle data with the functions that work on it.
order: 17
aliases: [object-oriented programming, OOP, objects]
related: [class, self, instance, method, attribute, Inheritance, dataclass]
status: draft
---
A class is a blueprint for your own kind of object. Each object made from it (an [[instance]]) has its own data (**attributes**) and shares the class's functions (**methods**).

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

- **`__init__`** runs when you create an object. It sets the starting attributes.
- **`self`** is the object the method was called on. `rex.describe()` is the same as `Dog.describe(rex)`, so `self` is `rex`. It must be the first parameter of every method.
- **Instance attributes** (`self.name`) belong to one object. **Class attributes** (`species`) are shared by all of them.

## Why classes?

A class keeps data and the code that works on it together. Without one, you'd have a dict and some loose functions that you have to keep in step. With one, the object does its own jobs.

## Make it print nicely

By default, printing an object shows something like `<__main__.Dog object at 0x7f...>`. Define `__repr__` to change that (see [[Representation]]):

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

For classes that mostly hold data, [[dataclass]] writes `__init__`, `__repr__` and `__eq__` for you:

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

A **classmethod** gets the class (`cls`) instead of an instance. It's often used to give a class another way to create objects. A **staticmethod** gets neither. It's a plain function kept in the class to keep things organised.
