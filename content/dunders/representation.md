---
title: Representation
summary: __repr__, __str__, __format__ and __bytes__: how objects turn into text.
order: 02
aliases: [__repr__, __str__, __format__, __bytes__]
related: [repr(), str(), format(), String formatting, Classes]
status: draft
---
Without these, printing your object shows something unhelpful like `<__main__.Point object at 0x7f3a...>`.

### object.__repr__()

The **developer's** view, shown by [[repr()]], in the REPL, in containers and in debuggers. Try to make it look like the code that recreates the object:

```python
class Point:
    def __init__(self, x, y):
        self.x, self.y = x, y
    def __repr__(self):
        return f"Point({self.x!r}, {self.y!r})"

p = Point(1, 2)
print(p)
print([p, Point(3, 4)])
```

```output
Point(1, 2)
[Point(1, 2), Point(3, 4)]
```

If you only write one of these methods, write `__repr__`, because `str()` falls back to it.

### object.__str__()

The **user's** view, used by [[print()]], [[str()]] and f-strings. Make it readable instead of exact:

```python
class Money:
    def __init__(self, cents):
        self.cents = cents
    def __repr__(self):
        return f"Money({self.cents})"
    def __str__(self):
        return f"${self.cents / 100:.2f}"

m = Money(1999)
print(m)
print(repr(m))
print([m])
```

```output
$19.99
Money(1999)
[Money(1999)]
```

The list shows the `repr` of its items, even when printed.

### object.__format__()

Handles the part after the colon in f-strings and [[format()]], so your objects can have their own format codes:

```python
class Money:
    def __init__(self, cents):
        self.cents = cents
    def __format__(self, spec):
        if spec == "short":
            return f"${self.cents // 100}"
        return f"${self.cents / 100:{spec or '.2f'}}"

m = Money(1999)
print(f"{m} {m:short} {m:.0f}")
```

```output
$19.99 $19 $20
```

### object.__bytes__()

Called by `bytes(obj)`. You'll rarely need it. It's useful for objects that have a natural binary form:

```python
class Colour:
    def __init__(self, r, g, b):
        self.rgb = (r, g, b)
    def __bytes__(self):
        return bytes(self.rgb)

print(bytes(Colour(255, 128, 0)))
```

```output
b'\xff\x80\x00'
```
