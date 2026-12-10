---
title: dict
summary: A mapping from unique keys to values, written {key: value}. Python's most-used data structure.
aliases: [dictionary, dictionaries, dicts]
related: [dict(), KeyError, set, defaultdict, Counter]
order: 03
status: draft
---
A dict stores *pairs*: each unique key points to a value. Looking up a value by its key is almost instant, however big the dict gets.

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

Looping over a dict gives its keys. Use `.items()` for pairs and `.values()` for values.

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

## Methods

Dicts have 11 methods.

### dict.get()

`get(key, default=None)` returns the value for `key`, or `default` if it's missing. It never raises `KeyError`.

```python
ages = {"Ana": 31}
print(ages.get("Ana"), ages.get("Cal"), ages.get("Cal", 0))
```

```output
31 None 0
```

### dict.keys()

Returns a *view* of the keys. Views are live: they update when the dict changes. They also support set operations.

```python
d = {"a": 1, "b": 2}
keys = d.keys()
d["c"] = 3
print(keys)
print(keys & {"b", "z"})
```

```output
dict_keys(['a', 'b', 'c'])
{'b'}
```

### dict.values()

Returns a live view of the values.

```python
prices = {"apple": 0.5, "fig": 1.25}
print(sum(prices.values()), max(prices.values()))
```

```output
1.75 1.25
```

### dict.items()

Returns a live view of `(key, value)` pairs. This is the usual way to loop over both.

```python
for name, age in {"Ana": 31, "Ben": 27}.items():
    print(f"{name} is {age}")
```

```output
Ana is 31
Ben is 27
```

### dict.pop()

`pop(key, default)` removes `key` and returns its value. Without a default, a missing key raises `KeyError`.

```python
stock = {"apple": 3, "fig": 0}
print(stock.pop("fig"))
print(stock.pop("kiwi", "none left"))
print(stock)
```

```output
0
none left
{'apple': 3}
```

### dict.popitem()

Removes and returns the **last** pair added. Useful for working through a dict until it's empty.

```python
tasks = {"wash": 1, "dry": 2, "fold": 3}
print(tasks.popitem())
print(tasks)
```

```output
('fold', 3)
{'wash': 1, 'dry': 2}
```

### dict.setdefault()

`setdefault(key, default=None)` returns the value for `key`. If the key is missing, it inserts `default` first.

```python
groups = {}
for word in ["apple", "avocado", "banana"]:
    groups.setdefault(word[0], []).append(word)
print(groups)
```

```output
{'a': ['apple', 'avocado'], 'b': ['banana']}
```

When you'd do this for every key, [[defaultdict]] does the same job more cleanly.

### dict.update()

Adds pairs from another dict (or from pairs, or keyword arguments), overwriting keys that already exist. It changes the dict in place. `|=` does the same.

```python
settings = {"theme": "dark", "size": 12}
settings.update({"size": 14}, font="mono")
print(settings)
```

```output
{'theme': 'dark', 'size': 14, 'font': 'mono'}
```

### dict.fromkeys()

A class method: `dict.fromkeys(keys, value=None)` makes a new dict with every key set to the same value.

```python
print(dict.fromkeys(["a", "b", "c"], 0))
print(list(dict.fromkeys("banana")))
```

```output
{'a': 0, 'b': 0, 'c': 0}
['b', 'a', 'n']
```

The second line removes duplicates and keeps the order. Be careful: with a mutable value like `[]`, every key shares the **same** list.

### dict.copy()

Returns a shallow copy: a new dict, but the values themselves are shared.

```python
a = {"tags": ["x"]}
b = a.copy()
b["tags"].append("y")
b["new"] = 1
print(a)
```

```output
{'tags': ['x', 'y']}
```

### dict.clear()

Removes every pair.

```python
d = {"a": 1}
d.clear()
print(d, len(d))
```

```output
{} 0
```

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

`|` (3.9+) merges two dicts. When both have the same key, the right side wins.

## Gotcha: keys must be hashable

Strings, numbers and tuples work as keys. Lists don't.

```python
{[1, 2]: "x"}
```

```output
Traceback (most recent call last):
  File "<string>", line 1, in <module>
TypeError: unhashable type: 'list'
```
