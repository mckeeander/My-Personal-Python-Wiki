---
title: collections
summary: Extra container types that do jobs a plain list, dict or tuple does awkwardly.
signature: import collections
related: [Counter, defaultdict, deque, namedtuple, dict, itertools]
order: 01
status: draft
---
Python's built-in containers ([[list]], [[dict]], [[tuple]], [[set]]) cover most needs. `collections` adds containers for jobs the built-ins make awkward: counting, grouping, queues and small records.

Four of them are used so often that they have their own pages in [Data Structures](#/structures). This page shows each one briefly, plus the two that don't have pages.

## Which one do I want?

| You want to... | Use |
|---|---|
| count how often things appear | `Counter` |
| group items into lists by a key without checking "is the key there yet?" | `defaultdict` |
| add and remove at both ends quickly (a queue) | `deque` |
| a tuple whose fields have names | `namedtuple` (or a [[dataclass]]) |
| look a key up in several dicts in turn | `ChainMap` |
| a dict where the order matters for `==` or you move keys to the end | `OrderedDict` |

### collections.Counter

A dict that counts things. Pass it any iterable and it tallies each item. See [[Counter]] for more.

```python
from collections import Counter

print(Counter("banana").most_common(2))
```

```output
[('a', 3), ('n', 2)]
```

### collections.defaultdict

A dict that creates a starting value the first time you use a missing key, so grouping needs no `if key not in d` check. See [[defaultdict]].

```python
from collections import defaultdict

groups = defaultdict(list)
for word in ["apple", "avocado", "banana"]:
    groups[word[0]].append(word)
print(dict(groups))
```

```output
{'a': ['apple', 'avocado'], 'b': ['banana']}
```

### collections.deque

A list-like sequence that is fast to change at both ends. See [[deque]].

```python
from collections import deque

d = deque([1, 2, 3])
d.rotate(1)       # move everything one step right; the last item wraps to the front
print(d)
```

```output
deque([3, 1, 2])
```

### collections.namedtuple

Makes a tuple class whose positions also have names, so `p.x` reads better than `p[0]`. See [[namedtuple]].

```python
from collections import namedtuple

Point = namedtuple("Point", ["x", "y"])
p = Point(3, 4)
print(p.x + p.y, p)
```

```output
7 Point(x=3, y=4)
```

### collections.OrderedDict

A dict that remembers insertion order. Since Python 3.7 every dict does that, so you rarely need it. Two things are still different: order counts when comparing with `==`, and it has `move_to_end()`.

```python
from collections import OrderedDict

a = OrderedDict(x=1, y=2)
b = OrderedDict(y=2, x=1)
print(a == b, dict(a) == dict(b))
a.move_to_end("x")
print(list(a))
```

```output
False True
['y', 'x']
```

### collections.ChainMap

Looks a key up in several dicts, in order, without copying them into one. It's good for layered settings: the user's choices first, then the defaults.

```python
from collections import ChainMap

defaults = {"theme": "dark", "size": 14}
user = {"size": 16}
settings = ChainMap(user, defaults)
print(settings["size"], settings["theme"])
```

```output
16 dark
```

Nothing is copied, so a change to `defaults` shows up in `settings` right away.
