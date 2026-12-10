---
title: math
summary: Square roots, rounding up and down, pi, logarithms, trig and other maths functions for numbers.
signature: import math
related: [float, int, Arithmetic operators, round(), abs(), pow(), random]
order: 08
status: draft
---
`math` has the maths functions that aren't built in. A few common ones *are* built in and don't need an import: [[round()]], [[abs()]], [[pow()]], [[sum()]], [[min()]] and [[max()]].

Most `math` functions return a [[float]], even when the answer is a whole number.

### math.sqrt()

The square root.

```python
import math

print(math.sqrt(16), math.sqrt(2))
```

```output
4.0 1.4142135623730951
```

A negative number has no real square root, so that's an error:

```python
import math

math.sqrt(-1)
```

```output
Traceback (most recent call last):
  ...
ValueError: math domain error
```

### math.floor()

Rounds **down** to a whole number, returning an [[int]]. "Down" means towards minus infinity, so `-2.5` becomes `-3`.

```python
import math

print(math.floor(2.7), math.floor(-2.5))
```

```output
2 -3
```

### math.ceil()

Rounds **up** (the "ceiling"). It's useful for questions like "how many boxes do I need?"

```python
import math

items, per_box = 23, 5
print(math.ceil(items / per_box))
```

```output
5
```

### math.pi

The constant π. `math.tau` is 2π, `math.e` is Euler's number, and `math.inf` is infinity.

```python
import math

print(math.pi)
print(math.e)
print(math.inf > 10 ** 100)
```

```output
3.141592653589793
2.718281828459045
True
```

### math.isclose()

Compares floats with a small tolerance. Floats can't store most decimals exactly, so `==` on calculated floats can give surprising results (see [[float]]).

```python
import math

print(0.1 + 0.2 == 0.3, math.isclose(0.1 + 0.2, 0.3))
```

```output
False True
```

### math.gcd()

The greatest common divisor: the biggest number that divides them all. `math.lcm()` is the least common multiple.

```python
import math

print(math.gcd(12, 18), math.lcm(4, 6))
```

```output
6 12
```

### math.prod()

Multiplies everything in an iterable together. It's like [[sum()]], but for multiplying.

```python
import math

print(math.prod([2, 3, 4]))
```

```output
24
```

### math.factorial()

`5!` = 5 × 4 × 3 × 2 × 1. Its relatives `comb()` and `perm()` count choices: how many ways to pick 2 of 5, without and with order mattering.

```python
import math

print(math.factorial(5), math.comb(5, 2), math.perm(5, 2))
```

```output
120 10 20
```

### math.log()

The natural logarithm, or a logarithm to the base you pass. `log10()` and `log2()` are shortcuts.

```python
import math

print(math.log(math.e), math.log(8, 2), math.log10(1000))
```

```output
1.0 3.0 3.0
```

### math.hypot()

The length of the long side of a right-angled triangle, or the distance from `(0, 0)` to a point. `math.dist()` gives the distance between two points.

```python
import math

print(math.hypot(3, 4), math.dist((1, 1), (4, 5)))
```

```output
5.0 5.0
```

### math.sin()

Trig functions (`sin`, `cos`, `tan` and the rest) take **radians**, not degrees. Convert with `math.radians()`.

```python
import math

print(math.sin(math.radians(30)))
print(round(math.sin(math.radians(30)), 10))
```

```output
0.49999999999999994
0.5
```

The first answer is slightly off 0.5 for the same reason as `0.1 + 0.2`: floats are close approximations.
