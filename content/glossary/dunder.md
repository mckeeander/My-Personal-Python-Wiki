---
title: dunder
summary: Short for "double underscore": special names like __init__ and __len__ that Python calls for you.
aliases: [dunder method, dunder methods, magic method, magic methods, special method]
related: [method, class, len(), repr()]
status: draft
---
**Dunder** methods have two underscores on each side, like `__init__`. You rarely call them directly; Python calls them when you use its syntax and built-ins.

| You write | Python calls |
|---|---|
| `Thing()` | `__init__` |
| `len(x)` | `x.__len__()` |
| `a + b` | `a.__add__(b)` |
| `a == b` | `a.__eq__(b)` |
| `x[0]` | `x.__getitem__(0)` |
| `print(x)` | `x.__str__()` |
| `for i in x` | `x.__iter__()` |

```python
class Playlist:
    def __init__(self, songs):
        self.songs = songs
    def __len__(self):
        return len(self.songs)

print(len(Playlist(["a", "b", "c"])))
```

```output
3
```

Defining dunders is how your own classes plug into Python's syntax.
