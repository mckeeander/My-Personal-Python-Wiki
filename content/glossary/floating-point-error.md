---
title: rounding error
summary: The tiny inaccuracy in float maths, like 0.1 + 0.2 giving 0.30000000000000004.
aliases: [floating-point error, rounding errors, float precision]
related: [float, math]
status: draft
---
Floats are stored in binary, and most decimals, like `0.1`, can't be written exactly in binary. The stored value is very slightly off, and the **rounding error** shows up in arithmetic.

```python
print(0.1 + 0.2)
print(0.1 + 0.2 == 0.3)
```

```output
0.30000000000000004
False
```

Compare floats with `math.isclose()` instead of `==`. Use `decimal.Decimal` for money. See [[float]].
