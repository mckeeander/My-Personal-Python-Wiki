---
title: abs()
summary: Returns the absolute value of a number: its distance from zero, always positive.
signature: abs(x)
related: [round(), divmod(), pow()]
status: draft
---
`abs()` removes the sign from a number. It works on `int`, `float` and `complex`, and on your own classes if they define `__abs__`.

```python
print(abs(-7))
print(abs(3.5))
print(abs(-0.0))
```

```output
7
3.5
0.0
```

## Distance between two numbers

A common use is finding how far apart two values are, whichever is bigger:

```python
a, b = 12, 30
print(abs(a - b))
print(abs(b - a))
```

```output
18
18
```

## Complex numbers

For a complex number, `abs()` gives its magnitude (its length as a point on a plane). It's always a `float`.

```python
print(abs(3 + 4j))
```

```output
5.0
```
