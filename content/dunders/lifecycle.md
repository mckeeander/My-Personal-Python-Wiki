---
title: Object lifecycle
summary: __new__, __init__ and __del__: how objects are created, set up and cleaned up.
order: 01
aliases: [__init__, __new__, __del__, constructor]
related: [Classes, self, dunder, Inheritance]
status: draft
---
Calling a class, as in `Dog("Rex")`, runs two steps: `__new__` **creates** the empty object, then `__init__` **fills it in**. You'll write `__init__` constantly and the other two rarely.

### object.__init__()

Sets up a freshly made object. It receives the new object as `self` plus whatever arguments were passed to the class. It must return `None`.

```python
class Player:
    def __init__(self, name, level=1):
        self.name = name
        self.level = level
        self.inventory = []

p = Player("Ana")
print(p.name, p.level, p.inventory)
```

```output
Ana 1 []
```

Creating the list **inside** `__init__` gives every player their own inventory. A list written at class level would be shared by all of them (see [[Mutability & references]]).

### object.__new__()

Actually creates the object, before `__init__` runs. It receives the **class** (`cls`) and must return the new instance. You only need it when subclassing immutable types like `int`, `str` or `tuple`, whose value can't be changed later in `__init__`:

```python
class Celsius(float):
    def __new__(cls, value):
        if value < -273.15:
            raise ValueError("below absolute zero")
        return super().__new__(cls, value)

t = Celsius(21.5)
print(t, t + 1, isinstance(t, float))
```

```output
21.5 22.5 True
```

### object.__del__()

Called when an object is about to be destroyed by the garbage collector. **When** that happens isn't guaranteed, so don't rely on it for important clean-up; use a [[Context managers|context manager]] instead.

```python
class Temp:
    def __del__(self):
        print("cleaning up")

t = Temp()
del t
print("after del")
```

```output
cleaning up
after del
```

Here it ran straight away because `t` was the only reference. `del t` removes the **name**; the object is destroyed only when no names point to it.
