---
title: Bitwise operators
summary: & | ^ ~ << >> work on the binary digits of integers; & | ^ also combine sets.
aliases: [bitwise, "&", "|", "^", "~", "<<", ">>", bit shift]
related: [int, bin(), set, Operator precedence]
order: 5
status: draft
---
These operators treat integers as rows of binary digits (bits) and work on each bit.

| Operator | Name | Bit is 1 when |
|---|---|---|
| `a & b` | AND | it's 1 in both |
| `a \| b` | OR | it's 1 in either |
| `a ^ b` | XOR | it's 1 in exactly one |
| `~a` | NOT | it was 0 (gives `-a - 1`) |
| `a << n` | shift left | moves bits left by `n` (multiplies by 2ⁿ) |
| `a >> n` | shift right | moves bits right by `n` (floor-divides by 2ⁿ) |

```python
a, b = 0b1100, 0b1010
print(f"{a & b:04b} {a | b:04b} {a ^ b:04b}")
print(~5, 1 << 4, 100 >> 2)
```

```output
1000 1110 0110
-6 16 25
```

## Flags

A classic use: storing several yes/no options in one number.

```python
READ, WRITE, EXEC = 4, 2, 1
perms = READ | WRITE
print(bool(perms & WRITE), bool(perms & EXEC))
perms |= EXEC
print(perms)
```

```output
True False
7
```

The `enum.Flag` class gives the same thing with names.

## The same symbols on sets and dicts

`&`, `|`, `^` and `-` do set operations on [[set]], and `|` merges dicts.

```python
print({1, 2, 3} & {2, 3, 4}, {1, 2} | {5})
print({"a": 1} | {"b": 2})
```

```output
{2, 3} {1, 2, 5}
{'a': 1, 'b': 2}
```

## Gotcha: `&` is not `and`

`&` and `|` bind more tightly than comparisons, so `x > 1 & y > 1` doesn't mean what it looks like. For conditions, use `and`/`or` (pandas is the exception, where you write `(a > 1) & (b > 1)` with brackets).
