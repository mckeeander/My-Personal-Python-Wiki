---
title: ValueError
summary: Raised when a value is the right type but not an acceptable value, like int("abc").
parent: Exception
related: [TypeError, int(), str.index()]
status: draft
---
```python
print(int("42"))
print(int("forty-two"))
```

```output
42
Traceback (most recent call last):
  File "<string>", line 2, in <module>
ValueError: invalid literal for int() with base 10: 'forty-two'
```

A string *is* the right type for `int()`. This particular string just can't be converted.

## Other common ones

```python
import math
try:
    a, b = [1, 2, 3]
except ValueError as err:
    print(err)
try:
    [1, 2].remove(9)
except ValueError as err:
    print(err)
try:
    math.sqrt(-1)
except ValueError as err:
    print(err)
```

```output
too many values to unpack (expected 2)
list.remove(x): x not in list
math domain error
```

## Raising it yourself

Use `ValueError` when your function gets an argument of the right type that makes no sense:

```python
def set_volume(level):
    if not 0 <= level <= 100:
        raise ValueError(f"volume must be 0-100, got {level}")
    return level

print(set_volume(70))
set_volume(150)
```

```output
70
Traceback (most recent call last):
  File "<string>", line 6, in <module>
  File "<string>", line 3, in set_volume
ValueError: volume must be 0-100, got 150
```
