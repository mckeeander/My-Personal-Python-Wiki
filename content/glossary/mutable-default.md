---
title: mutable default argument
summary: The bug where a default like [] is shared between every call to a function.
aliases: [mutable default, mutable defaults]
related: [Function arguments, None, mutable]
status: draft
---
Default values are created **once**, when `def` runs. A mutable default, like a list, is the same object every call:

```python
def add_item(item, basket=[]):
    basket.append(item)
    return basket

print(add_item("apple"))
print(add_item("pear"))
```

```output
['apple']
['apple', 'pear']
```

Use `None` as the default and make a new list inside the function:

```python
def add_item(item, basket=None):
    if basket is None:
        basket = []
    basket.append(item)
    return basket

print(add_item("apple"))
print(add_item("pear"))
```

```output
['apple']
['pear']
```
