---
title: namedtuple
summary: A tuple whose fields also have names, from collections.
signature: collections.namedtuple(typename, field_names)
related: [tuple, dataclass]
order: 10
status: draft
---
`namedtuple` makes a new tuple type whose items can be reached by name as well as by position. Code like `point.x` reads much better than `point[0]`.

```python
from collections import namedtuple

Point = namedtuple("Point", ["x", "y"])
p = Point(3, 4)
print(p)
print(p.x, p[1])
x, y = p
print(x + y)
```

```output
Point(x=3, y=4)
3 4
7
```

It's still a real tuple: immutable, unpackable, hashable, and as light as a normal tuple.

## Useful methods

```python
from collections import namedtuple

Player = namedtuple("Player", "name level")
ana = Player("Ana", 7)
print(ana._replace(level=8))
print(ana._asdict())
print(Player._fields)
```

```output
Player(name='Ana', level=8)
{'name': 'Ana', 'level': 7}
('name', 'level')
```

`_replace` returns a *new* tuple; the original can't change.

## The typed version

`typing.NamedTuple` does the same with class syntax and type hints:

```python
from typing import NamedTuple

class Point(NamedTuple):
    x: float
    y: float = 0.0

print(Point(1.5))
```

```output
Point(x=1.5, y=0.0)
```

If you need to change fields after creation, use a [[dataclass]] instead.
