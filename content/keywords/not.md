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

`if not items:` is the usual way to check whether something is empty.

```python
cart = []
if not cart:
    print("cart is empty")
```

```output
cart is empty
```

## `not in`, `is not`

Two operators read like English: `x not in y` and `x is not y`. Use them instead of `not x in y`.

```python
print("z" not in "cat")
print(None is not None)
```

```output
True
False
```

## Precedence

`not` is applied after comparisons, so `not a == b` means `not (a == b)`. It's applied before `and`/`or`, so `not a and b` means `(not a) and b`.
