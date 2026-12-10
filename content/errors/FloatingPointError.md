---
title: FloatingPointError
summary: A leftover: CPython never raises it for normal float maths. NumPy can.
parent: ArithmeticError
related: [ArithmeticError, float, OverflowError]
status: draft
---
In current Python, normal float operations don't raise `FloatingPointError`. Impossible results become `inf` or `nan`, or raise [[OverflowError]] or [[ZeroDivisionError]].

```python
print(1e308 * 10)
print(float("inf") - float("inf"))
print(issubclass(FloatingPointError, ArithmeticError))
```

```output
inf
nan
True
```

You might see it in NumPy if you tell NumPy to raise on floating-point problems with `numpy.seterr(all="raise")`.
