---
title: Comparison & hashing
summary: __eq__, __lt__ and the others, plus __hash__: making objects comparable, sortable and usable as dict keys.
order: 03
aliases: [__eq__, __lt__, __hash__, rich comparison]
related: [Comparison operators, hashable, NotImplemented, sorted(), Sorting]
status: draft
---
By default, `==` on your objects checks **identity** (the same object), and `<` raises [[TypeError]]. These methods change that.

| Operator | Method |
|---|---|
| `==` / `!=` | `__eq__` / `__ne__` |
| `<` / `<=` | `__lt__` / `__le__` |
| `>` / `>=` | `__gt__` / `__ge__` |

### object.__eq__()

```python
class Card:
    def __init__(self, rank, suit):
        self.rank, self.suit = rank, suit
    def __eq__(self, other):
        if not isinstance(other, Card):
            return NotImplemented
        return (self.rank, self.suit) == (other.rank, other.suit)

print(Card(10, "♥") == Card(10, "♥"))
print(Card(10, "♥") != Card(2, "♠"))
print(Card(10, "♥") == "ten")
```

```output
True
True
False
```

Returning [[NotImplemented]] for unknown types tells Python you don't know how to compare with that. Python then tries the other side, and finally falls back to `False`. You get `!=` for free, because Python inverts `__eq__`.

### object.__ne__()

The method behind `!=`. You almost never need to write it, because by default it returns the opposite of `__eq__`.

### object.__lt__()

Defining `__lt__` is enough for [[sorted()]], [[min()]] and [[max()]]:

```python
class Card:
    def __init__(self, rank):
        self.rank = rank
    def __lt__(self, other):
        return self.rank < other.rank
    def __repr__(self):
        return f"Card({self.rank})"

hand = [Card(9), Card(2), Card(13)]
print(sorted(hand), max(hand))
```

```output
[Card(2), Card(9), Card(13)] Card(13)
```

### object.__le__()

Behind `<=`. `__gt__` and `__ge__` work the same way for `>` and `>=`. Python tries the reflected method too: `a > b` can be answered by `b.__lt__(a)`.

### object.__gt__()

Behind `>`. Writing all four by hand is tedious. `functools.total_ordering` fills in the rest when you write `__eq__` and one of them:

```python
from functools import total_ordering

@total_ordering
class Version:
    def __init__(self, *parts):
        self.parts = parts
    def __eq__(self, other):
        return self.parts == other.parts
    def __lt__(self, other):
        return self.parts < other.parts

print(Version(1, 10) > Version(1, 9), Version(2, 0) >= Version(2, 0))
```

```output
True True
```

### object.__hash__()

[[hashable|Hashable]] objects can be set members and dict keys. The rule is: **objects that are equal must have the same hash**. So when you define `__eq__`, Python sets `__hash__` to `None`, which makes the object unhashable until you define a matching one:

```python
class Point:
    def __init__(self, x, y):
        self.x, self.y = x, y
    def __eq__(self, other):
        return (self.x, self.y) == (other.x, other.y)
    def __hash__(self):
        return hash((self.x, self.y))

visited = {Point(0, 0), Point(0, 0), Point(1, 2)}
print(len(visited))
```

```output
2
```

Only hash things that never change. If a point moved after being put in a set, the set couldn't find it any more. `@dataclass(frozen=True)` writes a safe `__eq__` and `__hash__` for you.
