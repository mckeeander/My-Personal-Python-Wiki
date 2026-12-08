---
title: OverflowError
summary: Raised when a number is too big to represent, typically a float result or a float conversion.
parent: ArithmeticError
related: [float, int, ArithmeticError]
status: draft
---
Python's integers never overflow: they just grow. Floats have a maximum (about `1.8e308`), and some operations that would go past it raise `OverflowError`.

```python
print(2 ** 2000 > 0)
import math
math.exp(1000)
```

```output
True
Traceback (most recent call last):
  File "<string>", line 3, in <module>
OverflowError: math range error
```

## Converting a huge int to float

```python
float(10 ** 400)
```

```output
Traceback (most recent call last):
  File "<string>", line 1, in <module>
OverflowError: int too large to convert to float
```

Plain float arithmetic like `1e308 * 10` doesn't raise; it gives `inf`. The fix is usually to keep numbers as ints, use logarithms, or use the `decimal` module.
