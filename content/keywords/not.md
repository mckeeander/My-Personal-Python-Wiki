---
title: not
summary: Logical NOT. Flips truthiness, always returning True or False.
signature: not x
related: [and, or, in, is]
status: draft
---
`not` turns a truthy value into `False` and a falsy value into `True`. Unlike `and`/`or`, it always returns a real boolean.

```python
print(not True)
print(not 0)
print(not [1, 2])
```

```output
False
True
False
```

## Checking for empty

`if not items:` is the Pythonic way to ask "is this empty?".

```python
cart = []
if not cart:
    print("cart is empty")
```

```output
cart is empty
```

## `not in`, `is not`

Two operators read like English: `x not in y` and `x is not y`. Prefer them over `not x in y`.

```python
print("z" not in "cat")
print(None is not None)
```

```output
True
False
```

## Precedence

`not` binds more loosely than comparisons, so `not a == b` means `not (a == b)`. It binds more tightly than `and`/`or`: `not a and b` means `(not a) and b`.
