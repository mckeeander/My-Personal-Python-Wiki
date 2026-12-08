---
title: float
summary: Numbers with a decimal point, stored approximately in binary.
aliases: [floating point, floats]
related: [float(), int, round(), complex]
order: 2
status: draft
---
A `float` is a number with a fractional part, like `3.14` or `-0.5`. Any calculation involving a float, or a true division with `/`, gives a float.

```python
print(3.14, 1e3, 2.5e-3)
print(type(1.0))
print(1 + 2.0, 7 / 7)
```

```output
3.14 1000.0 0.0025
<class 'float'>
3.0 1.0
```

`1e3` is scientific notation for 1 × 10³.

## Floats are approximate

Floats are stored in binary with about 15-17 significant digits. Many decimals, like 0.1, can't be stored exactly, so small errors creep in.

```python
print(0.1 + 0.2)
print(round(0.1 + 0.2, 2))
import math
print(math.isclose(0.1 + 0.2, 0.3))
```

```output
0.30000000000000004
0.3
True
```

Never compare floats with `==` after calculations; use `math.isclose()`. For money, use `decimal.Decimal`.

## Limits and special values

```python
import sys
print(sys.float_info.max)
print(1e308 * 10)
print(float("inf") - float("inf"))
```

```output
1.7976931348623157e+308
inf
nan
```

Too big becomes `inf`; meaningless results become `nan` ("not a number").

## Useful methods

```python
print((2.5).is_integer(), (3.0).is_integer())
print((0.75).as_integer_ratio())
```

```output
False True
(3, 4)
```
