---
title: pow()
summary: Raises a number to a power, with an optional fast modulo as a third argument.
signature: pow(base, exp, mod=None)
related: [abs(), divmod(), round()]
status: draft
---
`pow(base, exp)` is the same as `base ** exp`.

```python
print(pow(2, 10))
print(2 ** 10)
print(pow(9, 0.5))
print(pow(2, -1))
```

```output
1024
1024
3.0
0.5
```

A power of 0.5 is a square root. A negative power gives a fraction, so the result is a `float`.

## The three-argument form

`pow(base, exp, mod)` works out `(base ** exp) % mod` much faster than doing it in two steps, because it never builds the huge number in the middle. Cryptography relies on this.

```python
print(pow(7, 2_000_003, 13))
print(pow(3, -1, 7))
```

```output
2
5
```

`pow(3, -1, 7)` (Python 3.8+) finds the *modular inverse*: the number that times 3 gives remainder 1 when divided by 7. Check: `3 * 5 = 15 = 2 * 7 + 1`.

## Gotcha: `**` binds tighter than minus

```python
print(-2 ** 2)
print((-2) ** 2)
```

```output
-4
4
```

`-2 ** 2` means `-(2 ** 2)`.
