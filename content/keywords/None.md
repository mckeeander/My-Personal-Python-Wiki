---
title: None
summary: Python's "no value here" marker. It's the only value of the type NoneType.
related: [is, NoneType, True, False]
status: draft
---
`None` means "nothing" or "not set yet". A function returns it when it doesn't return anything else. It's also a common default for optional arguments.

```python
def greet(name):
    print("hi", name)

result = greet("Ana")
print(result)
```

```output
hi Ana
None
```

## Check for it with `is`

There's only ever one `None` object, so compare with `is`, not `==`. It's faster, and objects that redefine `==` can't fool it.

```python
value = None
if value is None:
    print("nothing yet")
print(value is not None)
```

```output
nothing yet
False
```

## As a default argument

`None` is the standard way to say "the caller didn't pass this".

```python
def add_item(item, basket=None):
    if basket is None:
        basket = []
    basket.append(item)
    return basket

print(add_item("apple"))
print(add_item("fig"))
```

```output
['apple']
['fig']
```

If you used `basket=[]` as the default instead, every call would share **one** list. This is a common bug. `None` plus a check avoids it.

## Gotcha: `None` isn't `0` or `""`

`None` is falsy, but it isn't equal to `0`, `False` or an empty string, and you can't do arithmetic with it.

```python
print(None == 0)
print(None + 1)
```

```output
False
Traceback (most recent call last):
  File "<string>", line 2, in <module>
TypeError: unsupported operand type(s) for +: 'NoneType' and 'int'
```
