---
title: dict()
summary: Makes a new dictionary from key/value pairs, keyword arguments or another mapping.
signature: dict(iterable=(), **kwargs)
related: [list(), zip(), set(), KeyError]
status: draft
---
`dict()` builds a dictionary: a collection that maps keys to values. Most of the time you'd write `{}` directly, but `dict()` is handy when the pairs come from somewhere else.

```python
print(dict(name="Ana", age=31))
print(dict([("x", 1), ("y", 2)]))
print(dict(zip(["a", "b"], [10, 20])))
print(dict())
```

```output
{'name': 'Ana', 'age': 31}
{'x': 1, 'y': 2}
{'a': 10, 'b': 20}
{}
```

Keyword arguments only work when the keys are valid names. For keys like `"first name"` or `1`, use `{}` or a list of pairs.

## Copying a dict

`dict(other)` makes a new dict with the same contents (a *shallow* copy: the values themselves aren't copied).

```python
original = {"a": 1}
copy = dict(original)
copy["b"] = 2
print(original, copy)
```

```output
{'a': 1} {'a': 1, 'b': 2}
```

## Combining

Extra keyword arguments add to (or override) what came first.

```python
defaults = {"color": "green", "size": 10}
print(dict(defaults, size=12))
```

```output
{'color': 'green', 'size': 12}
```

Since Python 3.7, dicts keep keys in the order they were added.
