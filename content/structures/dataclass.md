---
title: dataclass
summary: A decorator from dataclasses that writes __init__, __repr__ and __eq__ for classes that mainly hold data.
signature: "@dataclasses.dataclass"
since: 3.7
related: [class, namedtuple, dict]
order: 11
status: draft
---
A class that only holds a few values still needs a lot of boilerplate. `@dataclass` reads the fields you annotate with types and writes `__init__`, `__repr__` and `__eq__` for you.

```python
from dataclasses import dataclass

@dataclass
class Book:
    title: str
    pages: int
    read: bool = False

b = Book("Dune", 412)
print(b)
print(b.pages)
print(b == Book("Dune", 412))
b.read = True
print(b.read)
```

```output
Book(title='Dune', pages=412, read=False)
412
True
True
```

## Mutable defaults need a factory

A default like `tags: list = []` would be shared by every instance, so dataclasses don't allow it. Use `field(default_factory=list)` instead.

```python
from dataclasses import dataclass, field

@dataclass
class Playlist:
    name: str
    songs: list = field(default_factory=list)

a, b = Playlist("a"), Playlist("b")
a.songs.append("tune")
print(a.songs, b.songs)
```

```output
['tune'] []
```

## Frozen and ordered

`frozen=True` makes instances immutable (and hashable). `order=True` adds `<`, `>` and the other comparisons, comparing the fields in order.

```python
from dataclasses import dataclass

@dataclass(frozen=True, order=True)
class Version:
    major: int
    minor: int

print(sorted([Version(1, 4), Version(1, 2), Version(0, 9)]))
Version(1, 0).major = 2
```

```output
[Version(major=0, minor=9), Version(major=1, minor=2), Version(major=1, minor=4)]
Traceback (most recent call last):
  File "<string>", line 9, in <module>
  File "<string>", line 4, in __setattr__
dataclasses.FrozenInstanceError: cannot assign to field 'major'
```

## dataclass, namedtuple or dict?

| Use | When |
|---|---|
| `dict` | keys vary, or data comes straight from JSON |
| [[namedtuple]] | small, fixed, never changes, needs to be a tuple |
| `dataclass` | a real "thing" with named fields, maybe methods |
