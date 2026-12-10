---
title: Attribute access
summary: __getattr__, __getattribute__, __setattr__, __delattr__, __dir__ and __slots__: controlling obj.name.
order: 07
aliases: [__getattr__, __setattr__, __slots__, __getattribute__]
related: [getattr(), setattr(), attribute, AttributeError, Encapsulation & properties]
status: draft
---
Every `obj.name` goes through these methods. Overriding them is powerful but easy to get wrong, so try `@property` first (see [[Encapsulation & properties]]).

### object.__getattr__()

Called only when normal lookup **fails**, just before Python would raise [[AttributeError]]. It's a safe place for fallbacks and wrappers:

```python
class Config:
    def __init__(self, data):
        self._data = data
    def __getattr__(self, name):
        try:
            return self._data[name]
        except KeyError:
            raise AttributeError(f"no setting {name!r}") from None

c = Config({"theme": "green", "volume": 7})
print(c.theme, c.volume)
print(getattr(c, "missing", "default"))
```

```output
green 7
default
```

Raising `AttributeError` (not `KeyError`) keeps [[getattr()]] defaults and [[hasattr()]] working.

### object.__getattribute__()

Called for **every** attribute access, even ones that exist. You'll rarely need it, and it's risky: using `self.anything` inside it calls it again, forever. Use `super().__getattribute__(name)` to do the real lookup:

```python
class Logged:
    def __init__(self):
        self.x = 1
    def __getattribute__(self, name):
        if not name.startswith("_"):
            print("reading", name)
        return super().__getattribute__(name)

obj = Logged()
print(obj.x)
```

```output
reading x
1
```

### object.__setattr__()

Called for every `obj.name = value`, including the ones inside `__init__`. Again, call `super()` to store the value:

```python
class Locked:
    def __init__(self):
        self.ready = True
    def __setattr__(self, name, value):
        if getattr(self, "ready", False):
            raise AttributeError(f"can't set {name!r}: object is locked")
        super().__setattr__(name, value)

obj = Locked()
try:
    obj.colour = "red"
except AttributeError as err:
    print(err)
```

```output
can't set 'colour': object is locked
```

### object.__delattr__()

Called by `del obj.name`. It works like `__setattr__`. Call `super().__delattr__(name)` to do the deletion.

### object.__dir__()

Called by [[dir()]]. Override it to list dynamic attributes (like `Config`'s settings above) so editors and the REPL can autocomplete them:

```python
class Config:
    def __init__(self, data):
        self._data = data
    def __dir__(self):
        return list(self._data)

print(dir(Config({"volume": 7, "theme": "green"})))
```

```output
['theme', 'volume']
```

### object.__slots__

This isn't a method. It's a class attribute: a fixed list of allowed attribute names. Objects then store attributes in less memory (no `__dict__`), and typos raise errors:

```python
class Point:
    __slots__ = ("x", "y")
    def __init__(self, x, y):
        self.x, self.y = x, y

p = Point(1, 2)
p.z = 3
```

```output
Traceback (most recent call last):
  File "<string>", line 7, in <module>
AttributeError: 'Point' object has no attribute 'z' and no __dict__ for setting new attributes
```

Use it for classes with many thousands of instances. `@dataclass(slots=True)` does it for you.
