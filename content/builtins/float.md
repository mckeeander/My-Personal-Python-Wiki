---
title: float()
summary: Converts a number or a string to a floating-point number (a number with a decimal point).
signature: float(x=0.0, /)
related: [int(), round(), complex(), str()]
status: draft
---
`float()` turns a whole number or a numeric string into a `float`.

```python
print(float(3))
print(float("2.5"))
print(float("  -1e3  "))
print(float())
```

```output
3.0
2.5
-1000.0
0.0
```

Spaces around the number are allowed, and `1e3` means 1 × 10³.

## Special values

`float()` understands infinity and "not a number".

```python
inf = float("inf")
nan = float("nan")
print(inf > 10 ** 100)
print(nan == nan)
```

```output
True
False
```

`nan` is the only value that isn't equal to itself. Use `math.isnan()` to check for it.

## Gotcha: floats are approximate

Floats are stored in binary, and most decimals (like 0.1) can't be stored exactly. So small errors show up in arithmetic.

```python
print(0.1 + 0.2)
print(0.1 + 0.2 == 0.3)
import math
print(math.isclose(0.1 + 0.2, 0.3))
```

```output
0.30000000000000004
False
True
```

Compare floats with `math.isclose()`, not `==`. For money, use the `decimal` module.

## Gotcha: not every string is a number

```python
float("3,5")
```

```output
Traceback (most recent call last):
  File "<string>", line 1, in <module>
ValueError: could not convert string to float: '3,5'
```
