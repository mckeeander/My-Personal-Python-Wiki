---
title: Abstract classes & protocols
summary: Defining what methods a class must have, with abc.ABC or typing.Protocol.
order: 20
aliases: [ABC, abstract base class, abstractmethod, protocol, interface]
related: [Inheritance, NotImplementedError, duck typing, Type hints]
status: draft
---
Sometimes a base class only describes **what** subclasses must be able to do, without doing it itself. Python has two tools for this.

## `abc.ABC`: enforced by inheritance

Mark methods with `@abstractmethod`. Python then refuses to create an object of any class that hasn't written them all:

```python
from abc import ABC, abstractmethod

class Shape(ABC):
    @abstractmethod
    def area(self): ...

    def describe(self):
        return f"{type(self).__name__} with area {self.area()}"

class Square(Shape):
    def __init__(self, side):
        self.side = side
    def area(self):
        return self.side ** 2

class Blob(Shape):
    pass

print(Square(3).describe())
Blob()
```

```output
Square with area 9
Traceback (most recent call last):
  File "<string>", line 18, in <module>
TypeError: Can't instantiate abstract class Blob without an implementation for abstract method 'area'
```

That's stricter than raising [[NotImplementedError]], which only fails when the method is *called*.

## Duck typing

Python generally doesn't care what class something is, only whether it has the right methods: "if it walks like a duck and quacks like a duck…" ([[duck typing]]). `len()` works on anything with `__len__`; it doesn't require inheriting from anything.

```python
class Playlist:
    def __init__(self, songs):
        self.songs = songs
    def __len__(self):
        return len(self.songs)

print(len(Playlist(["a", "b"])))
```

```output
2
```

## `typing.Protocol`: duck typing with type hints

A `Protocol` describes the required methods for **type checkers**, without anyone needing to inherit from it:

```python
from typing import Protocol

class Speaker(Protocol):
    def speak(self) -> str: ...

class Robot:
    def speak(self) -> str:
        return "beep"

def announce(thing: Speaker) -> None:
    print(thing.speak())

announce(Robot())
```

```output
beep
```

`Robot` never mentions `Speaker`, yet a type checker like mypy accepts it because it has a matching `speak`. Use **ABCs** when you own the class family and want enforcement at runtime; use **Protocols** to describe "anything with these methods".
