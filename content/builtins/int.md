---
title: int()
summary: Converts a number or a string to a whole number (an integer).
signature: int(x=0, /, base=10)
related: [float(), round(), str(), bin(), hex()]
status: draft
---
`int()` turns floats, numeric strings and booleans into integers. Python's integers have no size limit.

```python
print(int("42"))
print(int(" -7 "))
print(int(3.99))
print(int(-3.99))
print(int(True))
```

```output
42
-7
3
-3
1
```

## Gotcha: it cuts off, it doesn't round

`int()` drops everything after the decimal point (it cuts towards zero). To round, use [[round()]].

```python
print(int(2.7), round(2.7))
```

```output
2 3
```

## Gotcha: decimal strings fail

A string must look like a whole number. If it has a decimal point, convert it with `float()` first.

```python
print(int(float("3.5")))
print(int("3.5"))
```

```output
3
Traceback (most recent call last):
  File "<string>", line 2, in <module>
ValueError: invalid literal for int() with base 10: '3.5'
```

## Other bases

`base` reads strings written in binary, hex or any base from 2 to 36. `base=0` works out the base from the prefix.

```python
print(int("ff", 16))
print(int("1010", 2))
print(int("0o17", 0))
print(int("1_000_000"))
```

```output
255
10
15
1000000
```

Underscores are allowed between digits to make big numbers easier to read, in strings and in code (`1_000_000`).
