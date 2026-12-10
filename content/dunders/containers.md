---
title: Container dunders
summary: __len__, __getitem__, __contains__, __iter__ and others: making objects behave like lists and dicts.
order: 05
aliases: [__len__, __getitem__, __iter__, __contains__, sequence protocol]
related: [len(), Iterators, sequence, mapping, in]
status: draft
---
These let your objects work with `len()`, `[]`, `in` and `for`, like the built-in containers.

### object.__len__()

Called by [[len()]]. It must return a whole number ≥ 0. If there's no `__bool__`, it also decides [[truthy|truthiness]]: a length of 0 is false.

```python
class Playlist:
    def __init__(self, *songs):
        self.songs = list(songs)
    def __len__(self):
        return len(self.songs)

print(len(Playlist("a", "b")), bool(Playlist()))
```

```output
2 False
```

### object.__getitem__()

Called by `obj[key]`. For sequences, the key is an index (or a [[slice()]] object). For mappings, it's any key:

```python
class Playlist:
    def __init__(self, *songs):
        self.songs = list(songs)
    def __getitem__(self, index):
        return self.songs[index]

p = Playlist("intro", "verse", "outro")
print(p[0], p[-1], p[1:])
for song in p:
    print(song)
```

```output
intro outro ['verse', 'outro']
intro
verse
outro
```

Even without `__iter__`, a `for` loop works. Python calls `__getitem__` with 0, 1, 2… until it raises [[IndexError]].

### object.__setitem__()

`obj[key] = value`:

```python
class Grid:
    def __init__(self):
        self.cells = {}
    def __setitem__(self, pos, value):
        self.cells[pos] = value
    def __getitem__(self, pos):
        return self.cells.get(pos, ".")

g = Grid()
g[2, 3] = "X"
print(g[2, 3], g[0, 0])
```

```output
X .
```

`g[2, 3]` passes the tuple `(2, 3)` as the key.

### object.__delitem__()

`del obj[key]`. Raise [[KeyError]] or [[IndexError]] if the key isn't there, like the built-ins do.

```python
class Bag:
    def __init__(self):
        self.items = {"pen": 2}
    def __delitem__(self, name):
        del self.items[name]

b = Bag()
del b["pen"]
print(b.items)
```

```output
{}
```

### object.__contains__()

Called by `x in obj`. Without it, Python loops through the object instead:

```python
class Range:
    def __init__(self, low, high):
        self.low, self.high = low, high
    def __contains__(self, value):
        return self.low <= value < self.high

print(5 in Range(1, 10), 50 in Range(1, 10))
```

```output
True False
```

### object.__iter__()

Called by [[iter()]] and `for`. Return an iterator. The easiest way is to make `__iter__` a generator with `yield` (see [[Iterators]] and [[Generators]]):

```python
class Team:
    def __init__(self, *names):
        self.names = names
    def __iter__(self):
        for name in self.names:
            yield name.title()

print(list(Team("ana", "ben")))
```

```output
['Ana', 'Ben']
```

### object.__next__()

Defined on **iterators**, not containers. It returns the next item or raises [[StopIteration]]. Called by [[next()]]. The [[Iterators]] page has a full example.

### object.__reversed__()

Called by [[reversed()]]. It's optional: without it, `reversed()` uses `__len__` and `__getitem__`.

```python
class Countdown:
    def __init__(self, n):
        self.n = n
    def __iter__(self):
        return iter(range(self.n, 0, -1))
    def __reversed__(self):
        return iter(range(1, self.n + 1))

print(list(Countdown(3)), list(reversed(Countdown(3))))
```

```output
[3, 2, 1] [1, 2, 3]
```

### object.__missing__()

Only for subclasses of `dict`. It's called when a key isn't found, instead of raising `KeyError`. This is how `defaultdict` and `Counter` work:

```python
class ZeroDict(dict):
    def __missing__(self, key):
        return 0

counts = ZeroDict()
for letter in "banana":
    counts[letter] += 1
print(counts)
```

```output
{'b': 1, 'a': 3, 'n': 2}
```

## Use the ABCs

`collections.abc` has base classes that fill in extra methods for you. When you subclass `Sequence` and write only `__getitem__` and `__len__`, you get `in`, `index`, `count`, iteration and `reversed` for free.
