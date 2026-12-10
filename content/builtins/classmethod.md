---
title: classmethod()
summary: Turns a method into one that receives the class (cls) instead of an instance (self).
signature: @classmethod
related: [staticmethod(), property(), super(), type()]
status: draft
---
A normal method gets the instance as its first argument, `self`. When you put `@classmethod` above a method, it gets the **class** instead, which is called `cls` by convention. You can call it on the class itself, without making an instance first.

It's mainly used for **alternative constructors**: other ways to build an object.

```python
class Date:
    def __init__(self, year, month, day):
        self.year, self.month, self.day = year, month, day

    @classmethod
    def from_string(cls, text):
        year, month, day = map(int, text.split("-"))
        return cls(year, month, day)

d = Date.from_string("2026-12-08")
print(d.year, d.month, d.day)
```

```output
2026 12 8
```

## Why `cls` instead of the class name?

Using `cls(...)` instead of `Date(...)` means subclasses get the right type back.

```python
class Date:
    def __init__(self, y):
        self.y = y
    @classmethod
    def first_year(cls):
        return cls(1)

class FancyDate(Date):
    pass

print(type(FancyDate.first_year()).__name__)
```

```output
FancyDate
```

The `@` syntax is a decorator. `@classmethod` above `def f` means the same as writing `f = classmethod(f)` after it.
