---
title: ArithmeticError
summary: The base class for maths errors: division by zero, overflow and floating-point failures.
parent: Exception
related: [ZeroDivisionError, OverflowError, FloatingPointError]
status: draft
---
You won't see `ArithmeticError` itself. You'll see one of its three children. Catching it catches all of them at once.

```python nobrowser
for expr in ["1 / 0", "10.0 ** 400"]:
    try:
        eval(expr)
    except ArithmeticError as err:
        print(type(err).__name__, "-", err)
```

```output
ZeroDivisionError - division by zero
OverflowError - (34, 'Numerical result out of range')
```
