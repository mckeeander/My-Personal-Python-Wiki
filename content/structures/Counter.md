---
title: Counter
summary: A dict subclass from collections for counting things.
signature: collections.Counter(iterable)
related: [dict, defaultdict, sorted(), max()]
order: 08
status: draft
---
`Counter` takes any iterable and counts how many times each item appears. It's a dict whose values are the counts.

```python
from collections import Counter

c = Counter("mississippi")
print(c)
print(c["s"], c["z"])
```

```output
Counter({'i': 4, 's': 4, 'p': 2, 'm': 1})
4 0
```

Missing items count as `0` instead of raising `KeyError`.

## Most common

```python
from collections import Counter

words = "the cat and the hat and the bat".split()
print(Counter(words).most_common(2))
```

```output
[('the', 3), ('and', 2)]
```

## Updating and combining

```python
from collections import Counter

stock = Counter(apple=3, fig=1)
stock.update(["apple", "kiwi"])
print(stock)
print(stock + Counter(fig=5))
print(stock.total())
```

```output
Counter({'apple': 4, 'fig': 1, 'kiwi': 1})
Counter({'fig': 6, 'apple': 4, 'kiwi': 1})
6
```

`.total()` (3.10+) adds up all the counts.

## Without Counter

Here's the same count done by hand, to show what Counter saves you:

```python
counts = {}
for ch in "hello":
    counts[ch] = counts.get(ch, 0) + 1
print(counts)
```

```output
{'h': 1, 'e': 1, 'l': 2, 'o': 1}
```

## Counter-only methods

Counter has every [[dict]] method, plus these:

| Method | Does |
|---|---|
| `most_common(n)` | the `n` highest counts, biggest first |
| `total()` | sum of all counts (3.10+) |
| `elements()` | each item repeated by its count |
| `update(it)` | **add** counts (a dict's `update` would replace them) |
| `subtract(it)` | take counts away (they can go negative) |

```python
from collections import Counter
c = Counter(a=2, b=1)
print(sorted(c.elements()))
c.subtract("aab")
print(c)
```

```output
['a', 'a', 'b']
Counter({'a': 0, 'b': 0})
```

