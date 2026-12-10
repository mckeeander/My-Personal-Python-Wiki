---
title: round()
summary: Rounds a number to a given number of decimal places (or to a whole number).
signature: round(number, ndigits=None)
related: [int(), format(), abs()]
status: draft
---
`round(x)` rounds to the nearest whole number and returns an `int`. `round(x, n)` rounds to `n` decimal places and returns a `float`.

```python
print(round(3.7))
print(round(3.14159, 2))
print(round(1234, -2))
```

```output
4
3.14
1200
```

A negative `ndigits` rounds to tens, hundreds and so on.

## Gotcha: halves round to even

When a number is exactly halfway, Python rounds to the nearest **even** number. This is called "banker's rounding". It stops totals from always drifting upwards.

```python
print(round(0.5), round(1.5), round(2.5), round(3.5))
```

```output
0 2 2 4
```

## Gotcha: floats aren't exact

`2.675` is stored as something slightly *below* 2.675, so it rounds down.

```python
print(round(2.675, 2))
```

```output
2.67
```

## Rounding for display

When you only want to *show* fewer decimals, format the number instead of rounding it.

```python
price = 4.5
print(f"${price:.2f}")
```

```output
$4.50
```

`round(4.5, 2)` gives `4.5`, not `4.50`. Numbers don't keep trailing zeros. Only formatted text does.
