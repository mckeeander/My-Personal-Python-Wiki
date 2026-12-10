---
title: vars()
summary: Returns an object's attribute dictionary (its __dict__).
signature: vars(object)
related: [dir(), locals(), getattr(), setattr()]
status: draft
---
Most objects store their attributes in a dictionary called `__dict__`. `vars(obj)` returns it, so it's a quick way to see an object's data.

```python
class Player:
    def __init__(self, name, level):
        self.name = name
        self.level = level

p = Player("Ana", 7)
print(vars(p))
```

```output
{'name': 'Ana', 'level': 7}
```

## `vars()` vs `dir()`

`vars()` shows only the object's **own data**. [[dir()]] shows every name you can reach, including methods and everything inherited.

```python
class Player:
    def __init__(self):
        self.name = "Ana"
    def greet(self):
        return "hi"

p = Player()
print(vars(p))
print("greet" in dir(p), "greet" in vars(p))
```

```output
{'name': 'Ana'}
True False
```

## Not everything has one

Built-in values like numbers and strings don't keep a `__dict__`.

```python
vars(42)
```

```output
Traceback (most recent call last):
  File "<string>", line 1, in <module>
TypeError: vars() argument must have __dict__ attribute
```

With no argument, `vars()` acts like [[locals()]].
