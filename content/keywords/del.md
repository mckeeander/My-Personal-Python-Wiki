---
title: del
summary: Deletes a name, a list item or slice, a dict key, or an attribute.
signature: del target
related: [delattr(), list, dict, None]
status: draft
---
`del` removes things. What it removes depends on what you give it.

```python
items = ["a", "b", "c", "d"]
del items[0]
print(items)
del items[1:]
print(items)

ages = {"Ana": 31, "Ben": 27}
del ages["Ben"]
print(ages)
```

```output
['b', 'c', 'd']
['b']
{'Ana': 31}
```

## Deleting a name

`del x` removes the *name* `x`. Using `x` afterwards raises `NameError`.

```python
x = 10
del x
print(x)
```

```output
Traceback (most recent call last):
  File "<string>", line 3, in <module>
NameError: name 'x' is not defined
```

## Gotcha: `del` removes a name, not the object

If another name still refers to the object, the object stays. Python only frees an object when nothing refers to it any more.

```python
a = [1, 2]
b = a
del a
print(b)
```

```output
[1, 2]
```

## `del` or `pop()`?

`del items[i]` and `del d[key]` only remove. `items.pop(i)` and `d.pop(key)` remove **and** give you the value back.
