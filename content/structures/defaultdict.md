---
title: defaultdict
summary: A dict from collections that creates a default value for missing keys automatically.
signature: collections.defaultdict(default_factory)
related: [dict, Counter, KeyError]
order: 09
status: draft
---
A normal dict raises [[KeyError]] for a missing key. A `defaultdict` instead calls a *factory* function to create a starting value, stores it, and carries on.

```python
from collections import defaultdict

groups = defaultdict(list)
for word in ["apple", "avocado", "banana", "blueberry", "cherry"]:
    groups[word[0]].append(word)
print(dict(groups))
```

```output
{'a': ['apple', 'avocado'], 'b': ['banana', 'blueberry'], 'c': ['cherry']}
```

The first time `groups["a"]` is touched, `list()` creates an empty list for it.

## Common factories

| Factory | Default value | Good for |
|---|---|---|
| `list` | `[]` | grouping |
| `int` | `0` | counting |
| `set` | `set()` | unique groups |
| `lambda: "?"` | anything you like | custom defaults |

```python
from collections import defaultdict

scores = defaultdict(int)
for player in ["Ana", "Ben", "Ana"]:
    scores[player] += 10
print(dict(scores))
```

```output
{'Ana': 20, 'Ben': 10}
```

## Gotcha: just looking creates the key

Reading a missing key adds it. Use `in` to check without creating.

```python
from collections import defaultdict
d = defaultdict(list)
print("x" in d)
d["x"]
print("x" in d)
```

```output
False
True
```

Pass the factory **itself** (`list`), not a call (`list()`).
