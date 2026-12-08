---
title: Type hints
summary: Annotating what types variables and functions expect, for editors and type checkers.
order: 23
aliases: [type annotations, typing, mypy]
related: [type-hint, Abstract classes & protocols, dataclass, type]
status: draft
---
[[type-hint|Type hints]] say what types a function expects and returns. **Python ignores them when running**: they're for you, your editor (better autocomplete and warnings) and tools like mypy that check your code.

```python
def greet(name: str, times: int = 1) -> str:
    return ("Hi " + name + "! ") * times

print(greet("Ana", 2))
print(greet.__annotations__)
```

```output
Hi Ana! Hi Ana! 
{'name': <class 'str'>, 'times': <class 'int'>, 'return': <class 'str'>}
```

Python just stores the hints in `__annotations__`. Calling `greet(5)` would still crash, but on `"Hi " + 5`, not because of the hint. A type checker would warn you before you run anything.

## Common hints

```python
from collections.abc import Iterable, Callable

def total(prices: list[float]) -> float:
    return sum(prices)

def lookup(table: dict[str, int], key: str) -> int | None:
    return table.get(key)

def apply(func: Callable[[int], int], values: Iterable[int]) -> list[int]:
    return [func(v) for v in values]

print(total([1.5, 2.0]), lookup({"a": 1}, "b"), apply(abs, (-1, 2)))
```

```output
3.5 None [1, 2]
```

| Hint | Means |
|---|---|
| `list[int]`, `dict[str, float]`, `tuple[int, str]` | containers and what's in them |
| `int \| None` | an int or None (older code writes `Optional[int]`) |
| `Iterable[str]` | anything you can loop over to get strings |
| `Callable[[int], str]` | a function taking an int and returning a str |
| `Any` | anything; switches checking off |

## Variables and classes

```python
from dataclasses import dataclass

count: int = 0
names: list[str] = []

@dataclass
class Item:
    name: str
    price: float = 0.0

print(Item("tea"))
print(Item.__annotations__)
```

```output
Item(name='tea', price=0.0)
{'name': <class 'str'>, 'price': <class 'float'>}
```

## Type aliases

The [[type]] soft keyword (3.12+) names a complicated hint:

```python
type Grid = list[list[int]]

def size(g: Grid) -> int:
    return len(g) * len(g[0])

print(size([[1, 2], [3, 4]]))
```

```output
4
```

## Should you use them?

For small scripts, they're optional. For anything you'll come back to, they make code easier to read and catch many bugs early. A good start: annotate function parameters and return values.
