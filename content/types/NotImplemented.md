---
title: NotImplemented
summary: A special value comparison and arithmetic methods return to say "I don't know how; try the other object".
related: [None, Ellipsis, NotImplementedError]
order: 9
status: draft
---
When Python evaluates `a == b` or `a + b`, it first asks `a` (via `__eq__`, `__add__`...). If `a` returns `NotImplemented`, Python then asks `b` (via its reflected method). Only if both give up do you get the default (for `==`, an identity check) or a `TypeError`.

```python
class Meters:
    def __init__(self, value):
        self.value = value
    def __add__(self, other):
        if isinstance(other, Meters):
            return Meters(self.value + other.value)
        return NotImplemented

print((Meters(2) + Meters(3)).value)
Meters(2) + "five"
```

```output
5
Traceback (most recent call last):
  File "<string>", line 10, in <module>
TypeError: unsupported operand type(s) for +: 'Meters' and 'str'
```

Returning `NotImplemented` gave `str` a chance to handle it; when it couldn't either, Python raised a clear `TypeError`.

## Don't confuse it with `NotImplementedError`

| Name | What it is | Used for |
|---|---|---|
| `NotImplemented` | a value you **return** | operator methods |
| `NotImplementedError` | an exception you **raise** | "subclasses must write this method" |

`NotImplemented` is truthy, but using it in a boolean context is deprecated and warns since 3.9.
