---
title: dict
summary: A mapping from unique keys to values, written {key: value}; Python's most-used data structure.
aliases: [dictionary, dictionaries, dicts]
related: [dict(), KeyError, set, defaultdict, Counter]
order: 03
status: draft
---
A dict stores *pairs*: each unique key points to a value. Looking up a value by its key is near-instant, however big the dict gets.

```python
ages = {"Ana": 31, "Ben": 27}
ages["Cal"] = 45
ages["Ana"] = 32
print(ages)
print(ages["Ben"], len(ages), "Cal" in ages)
```

```output
{'Ana': 32, 'Ben': 27, 'Cal': 45}
27 3 True
```

Assigning to an existing key replaces its value. Dicts remember insertion order (since 3.7).

## Looping

Looping over a dict gives its keys. Use `.items()` for pairs, `.values()` for values.

```python
prices = {"apple": 0.5, "fig": 1.25}
for fruit, price in prices.items():
    print(f"{fruit}: {price}")
print(list(prices.values()))
```

```output
apple: 0.5
fig: 1.25
[0.5, 1.25]
```

## Missing keys

`d[key]` raises [[KeyError]] if the key isn't there. `.get()` returns a default instead, and `.setdefault()` adds one.

```python
counts = {}
for word in ["a", "b", "a"]:
    counts[word] = counts.get(word, 0) + 1
print(counts)
```

```output
{'a': 2, 'b': 1}
```

(For counting, [[Counter]] does this for you.)

## Common methods

| Method | Does |
|---|---|
| `get(k, default)` | value for `k`, or `default` |
| `keys()` / `values()` / `items()` | live views of the contents |
| `pop(k)` | remove `k` and return its value |
| `update(other)` | add/overwrite pairs from another dict |
| `setdefault(k, v)` | get `k`, inserting `v` first if missing |

## Merging and comprehensions

```python
a = {"x": 1, "y": 2}
b = {"y": 20, "z": 30}
print(a | b)
print({n: n * n for n in range(4)})
```

```output
{'x': 1, 'y': 20, 'z': 30}
{0: 0, 1: 1, 2: 4, 3: 9}
```

`|` (3.9+) merges; the right side wins on clashes.

## Gotcha: keys must be hashable

Strings, numbers and tuples work as keys; lists don't.

```python
{[1, 2]: "x"}
```

```output
Traceback (most recent call last):
  File "<string>", line 1, in <module>
TypeError: unhashable type: 'list'
```
