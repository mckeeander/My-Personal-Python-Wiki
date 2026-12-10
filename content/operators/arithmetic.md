---
title: Arithmetic operators
summary: + - * / // % ** for maths, and what each one does to ints, floats and other types.
aliases: [arithmetic, "+", "-", "*", "/", "//", "%", "**", floor division, modulo, power operator]
related: [int, float, divmod(), pow(), Operator precedence]
order: 1
status: draft
---
| Operator | Name | `7 op 2` | Result type |
|---|---|---|---|
| `+` | addition | `9` | int if both are ints |
| `-` | subtraction | `5` | int if both are ints |
| `*` | multiplication | `14` | int if both are ints |
| `/` | true division | `3.5` | **always float** |
| `//` | floor division | `3` | int if both are ints |
| `%` | modulo (remainder) | `1` | int if both are ints |
| `**` | power | `49` | int, unless the power is negative |
| `-x` / `+x` | negation / plus | `-7` | same as `x` |

```python
print(7 + 2, 7 - 2, 7 * 2)
print(7 / 2, 7 // 2, 7 % 2, 7 ** 2)
print(8 / 2, 2 ** -1, 7.0 // 2)
```

```output
9 5 14
3.5 3 1 49
4.0 0.5 3.0
```

Mixing an int and a float gives a float.

## `//` and `%` go together

`a // b` is how many whole times `b` fits into `a`. `a % b` is what's left over. Together they always give `(a // b) * b + (a % b) == a`. Both round **down**, even for negative numbers.

```python
print(17 // 5, 17 % 5)
print(-17 // 5, -17 % 5)
print(int(-17 / 5))
```

```output
3 2
-4 3
-3
```

`//` rounds towards negative infinity. `int()` cuts towards zero. [[divmod()]] gives both results at once.

## Uses of `%`

```python
print(10 % 2 == 0)
print(37 % 12)
print(1234 % 10)
```

```output
True
1
4
```

The three lines above check for an even number, wrap around a 12-hour clock, and get the last digit.

## On other types

Some operators also work on things that aren't numbers:

```python
print("ab" + "cd", "ha" * 3)
print([1, 2] + [3], [0] * 4)
print("total: " + 5)
```

```output
abcd hahaha
[1, 2, 3] [0, 0, 0, 0]
Traceback (most recent call last):
  File "<string>", line 3, in <module>
TypeError: can only concatenate str (not "int") to str
```

## Division by zero

```python
print(5 / 0)
```

```output
Traceback (most recent call last):
  File "<string>", line 1, in <module>
ZeroDivisionError: division by zero
```

## Under the hood

Each operator calls a dunder method: `a + b` calls `a.__add__(b)`, `a * b` calls `a.__mul__(b)`, and so on. This is how your own classes can support operators. `@` (matrix multiplication, `__matmul__`) exists too. No built-in type uses it, but NumPy does.
