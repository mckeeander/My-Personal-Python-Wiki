---
title: divmod()
summary: Divides two numbers and returns the whole-number quotient and the remainder together.
signature: divmod(a, b)
related: [abs(), round(), pow()]
status: draft
---
`divmod(a, b)` returns the tuple `(a // b, a % b)`: how many whole times `b` fits into `a`, and what's left over.

```python
print(divmod(17, 5))
q, r = divmod(17, 5)
print(f"17 = 5 * {q} + {r}")
```

```output
(3, 2)
17 = 5 * 3 + 2
```

## Converting units

It's useful for questions like "how many hours and minutes is this?":

```python
seconds = 7384
minutes, secs = divmod(seconds, 60)
hours, minutes = divmod(minutes, 60)
print(f"{hours}h {minutes}m {secs}s")
```

```output
2h 3m 4s
```

## Gotcha: negative numbers round down

`//` always rounds towards negative infinity, not towards zero. So the remainder takes the sign of the divisor.

```python
print(divmod(-7, 2))
print(divmod(7, -2))
```

```output
(-4, 1)
(-4, -1)
```

Check: `2 * -4 + 1 == -7`. Dividing by zero raises `ZeroDivisionError`.
