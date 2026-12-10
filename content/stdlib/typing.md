---
title: typing
summary: The extra pieces for type hints: Literal, TypedDict, Protocol, Callable, generics and more.
signature: import typing
related: [Type hints, dataclasses, enum, collections]
order: 12
status: draft
---
[[Type hints]] say what types a function expects and returns. Simple hints don't need an import: `int`, `str`, `list[str]`, `dict[str, int]`, `int | None`. The `typing` module adds the pieces for describing everything else.

> **Hints aren't checked when the code runs.** Python stores them and moves on. A separate tool called a **type checker**, such as mypy or Pyright (built into most editors), reads them and warns you about mistakes before you run anything.

```python
from typing import Literal

def set_mode(mode: Literal["light", "dark"]) -> str:
    return f"mode is {mode}"

print(set_mode("dark"))
print(set_mode("purple"))   # a type checker flags this line; Python runs it anyway
```

```output
mode is dark
mode is purple
```

### typing.Optional

`Optional[X]` means "an `X` or `None`". Since Python 3.10, the shorter `X | None` means the same thing, and most new code uses it.

```python
def find(name: str, names: list[str]) -> int | None:
    return names.index(name) if name in names else None

print(find("ben", ["ana", "ben"]), find("cal", ["ana", "ben"]))
print(find.__annotations__["return"])
```

```output
1 None
int | None
```

### typing.Union

`Union[X, Y]` means "an `X` or a `Y`". It's the older way to write `X | Y`.

```python
def double(value: int | str) -> int | str:
    return value * 2

print(double(4), double("ab"))
```

```output
8 abab
```

### typing.Any

Turns checking off for one value: it can be anything, and you can do anything with it. It's useful while you're sketching, but the checker can't help you anywhere you use `Any`.

```python
from typing import Any

def show(value: Any) -> None:
    print(repr(value))

show(3)
show([1, "two"])
```

```output
3
[1, 'two']
```

### typing.Literal

Only these exact values are allowed, as in the `set_mode` example at the top.

### typing.Callable

A function (or anything you can call). `Callable[[int], str]` means "takes one `int` and returns a `str`". New code imports it from `collections.abc`. `typing.Callable` is the older place for the same thing.

```python
from collections.abc import Callable

def apply(f: Callable[[int], int], x: int) -> int:
    return f(x)

print(apply(lambda n: n * 10, 4))
```

```output
40
```

### typing.TypedDict

Describes a dict with fixed keys, each with its own type. When the code runs, it's a plain dict. The checker makes sure the keys and value types are right.

```python
from typing import TypedDict

class Movie(TypedDict):
    title: str
    year: int

m: Movie = {"title": "Arrival", "year": 2016}
print(m["title"], type(m).__name__)
```

```output
Arrival dict
```

### typing.NamedTuple

A [[namedtuple]] written as a class, with types and defaults.

```python
from typing import NamedTuple

class Point(NamedTuple):
    x: float
    y: float = 0.0

p = Point(3)
print(p, p.x)
```

```output
Point(x=3, y=0.0) 3
```

For records you'll change, a [[dataclass]] is usually a better fit.

### typing.Protocol

Describes what an object must be able to **do**, not what class it is. It's [[duck typing]] that the checker understands. `Dog` below never mentions `Greeter`, but it fits because it has a matching `greet` method.

```python
from typing import Protocol

class Greeter(Protocol):
    def greet(self) -> str: ...

class Dog:
    def greet(self) -> str:
        return "woof"

def welcome(g: Greeter) -> None:
    print(g.greet())

welcome(Dog())
```

```output
woof
```

### typing.TypeVar

A placeholder type, so a hint can say "whatever type goes in comes back out". Since Python 3.12, you write the placeholder in square brackets after the function name instead.

```python
def first[T](items: list[T]) -> T:
    return items[0]

print(first([3, 1, 2]), first(["a", "b"]))
```

```output
3 a
```

The checker now knows `first([3, 1, 2])` is an `int` and `first(["a", "b"])` is a `str`. The older spelling is `T = TypeVar("T")` followed by `def first(items: list[T]) -> T`.

### typing.Final

A name that shouldn't be reassigned: a constant. Like every hint, only the checker enforces it.

```python
from typing import Final

MAX_SIZE: Final = 100
MAX_SIZE = 200   # the checker reports this; Python allows it
print(MAX_SIZE)
```

```output
200
```

### typing.TYPE_CHECKING

It's `False` when the program runs, but type checkers treat it as `True`. Imports that are only needed for hints go under `if TYPE_CHECKING:`, so they cost nothing when the code runs.

```python
from typing import TYPE_CHECKING

print(TYPE_CHECKING)
```

```output
False
```
