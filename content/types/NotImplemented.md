---
title: NotImplemented
summary: A special value that comparison and arithmetic methods return to say "I can't do this; try the other object".
related: [None, Ellipsis, NotImplementedError]
order: 9
status: draft
---
When Python runs `a == b` or `a + b`, it asks `a` first (through `__eq__`, `__add__`, and so on). If `a` returns `NotImplemented`, Python then asks `b` (through its reflected method). If both give up, you get the default: an identity check for `==`, or a `TypeError` for the others.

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

Returning `NotImplemented` gave `str` a chance to handle it. When `str` couldn't either, Python raised a clear `TypeError`.

## Don't confuse it with `NotImplementedError`

| Name | What it is | Used for |
|---|---|---|
| `NotImplemented` | a value you **return** | operator methods |
| `NotImplementedError` | an exception you **raise** | "subclasses must write this method" |

`NotImplemented` is truthy, but using it as a true/false value has been deprecated since 3.9 and gives a warning.
