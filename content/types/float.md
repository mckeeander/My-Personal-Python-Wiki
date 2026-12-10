---
title: float
summary: Numbers with a decimal point, stored in binary as close approximations.
aliases: [floating point, floats]
related: [float(), int, round(), complex]
order: 2
status: draft
---
A `float` is a number with a fractional part, like `3.14` or `-0.5`. Any calculation with a float in it gives a float, and so does any division with `/`.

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

Floats are stored in binary, with about 15–17 significant digits. Many decimals, like 0.1, can't be stored exactly, so small errors creep in.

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

After a calculation, don't compare floats with `==`. Use `math.isclose()`. For money, use `decimal.Decimal`.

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

A number that's too big becomes `inf`. A result that has no meaning becomes `nan` ("not a number").

## Methods and attributes

Floats have 5 methods and 2 attributes.

### float.is_integer()

`True` if the float has no fractional part.

```python
print((2.5).is_integer(), (3.0).is_integer())
```

```output
False True
```

### float.as_integer_ratio()

Returns the **exact** fraction the float stores. It shows that 0.1 isn't really 0.1.

```python
print((0.75).as_integer_ratio())
print((0.1).as_integer_ratio())
```

```output
(3, 4)
(3602879701896397, 36028797018963968)
```

### float.hex()

Writes the float's exact binary value in hexadecimal, with no rounding error.

```python
print((0.5).hex(), (3.0).hex())
```

```output
0x1.0000000000000p-1 0x1.8000000000000p+1
```

### float.fromhex()

The reverse of `hex()`, called on the class.

```python
print(float.fromhex("0x1.8p+1"))
```

```output
3.0
```

### float.conjugate()

Returns the float itself. It's there so floats work anywhere complex numbers do.

```python
print((2.5).conjugate())
```

```output
2.5
```

### float.real

The real part, which is the float itself.

```python
print((2.5).real)
```

```output
2.5
```

### float.imag

The imaginary part, which is always `0.0`.

```python
print((2.5).imag)
```

```output
0.0
```
