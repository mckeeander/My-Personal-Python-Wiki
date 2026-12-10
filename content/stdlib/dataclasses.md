---
title: dataclasses
summary: The module behind @dataclass: fields with defaults, converting to dicts, copying with changes, frozen and ordered classes.
signature: from dataclasses import dataclass, field
related: [dataclass, Classes, namedtuple, typing, __init__]
order: 13
status: draft
---
The [[dataclass]] page covers the basics: `@dataclass` reads your class's type hints and writes `__init__`, `__repr__` and `__eq__` for you. This page covers the rest of the module: the functions that work with dataclasses and the options you can turn on.

### dataclasses.dataclass

The decorator itself. Each class attribute with a type hint becomes a field. When you give one a value, that's its default.

```python
from dataclasses import dataclass

@dataclass
class Book:
    title: str
    pages: int = 0

b = Book("Dune", 412)
print(b, b == Book("Dune", 412))
```

```output
Book(title='Dune', pages=412) True
```

Options go in brackets: `@dataclass(frozen=True, order=True)`. Both are shown further down.

### dataclasses.field()

Adjusts one field. It's mainly used for a **mutable** default, like an empty list. A plain `= []` would be shared by every object, so dataclasses don't allow it:

```python
from dataclasses import dataclass

@dataclass
class Cart:
    items: list = []
```

```output
Traceback (most recent call last):
  ...
ValueError: mutable default <class 'list'> for field items is not allowed: use default_factory
```

`field(default_factory=list)` calls `list()` to make a fresh list for each object:

```python
from dataclasses import dataclass, field

@dataclass
class Cart:
    items: list[str] = field(default_factory=list)

a, b = Cart(), Cart()
a.items.append("milk")
print(a, b)
```

```output
Cart(items=['milk']) Cart(items=[])
```

`field(repr=False)` hides a field from the printout, and `field(compare=False)` leaves it out of `==`.

### dataclasses.asdict()

Turns a dataclass object into a dict, including any dataclasses nested inside it. It's useful right before [[json]].

```python
from dataclasses import asdict, dataclass

@dataclass
class Book:
    title: str
    pages: int

print(asdict(Book("Dune", 412)))
```

```output
{'title': 'Dune', 'pages': 412}
```

### dataclasses.astuple()

The same, but into a tuple.

```python
from dataclasses import astuple, dataclass

@dataclass
class Point:
    x: int
    y: int

print(astuple(Point(3, 4)))
```

```output
(3, 4)
```

### dataclasses.replace()

Makes a copy with some fields changed. This is how you "change" a frozen dataclass.

```python
from dataclasses import dataclass, replace

@dataclass(frozen=True)
class Settings:
    theme: str = "dark"
    size: int = 14

big = replace(Settings(), size=18)
print(big)
```

```output
Settings(theme='dark', size=18)
```

### dataclasses.fields()

The fields of a dataclass, in order, with their names, types and defaults.

```python
from dataclasses import dataclass, fields

@dataclass
class Book:
    title: str
    pages: int = 0

print([(f.name, f.type.__name__) for f in fields(Book)])
```

```output
[('title', 'str'), ('pages', 'int')]
```

## `frozen=True`

Makes objects read-only after they're made. Frozen objects are also [[hashable]], so they can go in a set or be dict keys.

```python
from dataclasses import dataclass

@dataclass(frozen=True)
class Point:
    x: int
    y: int

p = Point(1, 2)
print({p: "start"})
p.x = 5
```

```output
{Point(x=1, y=2): 'start'}
Traceback (most recent call last):
  ...
dataclasses.FrozenInstanceError: cannot assign to field 'x'
```

## `order=True`

Adds `<`, `<=`, `>` and `>=`, comparing field by field in order, so a list of them can be sorted.

```python
from dataclasses import dataclass

@dataclass(order=True)
class Version:
    major: int
    minor: int

print(sorted([Version(1, 10), Version(1, 2), Version(0, 9)]))
```

```output
[Version(major=0, minor=9), Version(major=1, minor=2), Version(major=1, minor=10)]
```

## `__post_init__`

The generated `__init__` calls `__post_init__` at the end, if you write one. Use it to check values or work out new ones.

```python
from dataclasses import dataclass, field

@dataclass
class Rectangle:
    width: float
    height: float
    area: float = field(init=False)

    def __post_init__(self):
        if self.width < 0 or self.height < 0:
            raise ValueError("sides can't be negative")
        self.area = self.width * self.height

print(Rectangle(3, 4))
Rectangle(-1, 4)
```

```output
Rectangle(width=3, height=4, area=12)
Traceback (most recent call last):
  ...
ValueError: sides can't be negative
```
