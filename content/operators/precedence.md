---
title: Operator precedence
summary: Which operators are applied first when an expression has several, from brackets down to lambda.
aliases: [precedence, order of operations]
related: [Arithmetic operators, Logical operators, Comparison operators]
order: 8
status: draft
---
When an expression has several operators, Python applies the higher ones first, like in maths (multiplication before addition). Operators on the same row go left to right, except `**`, which goes right to left.

| Highest to lowest | Operators |
|---|---|
| 1 | `(...)`, `[...]`, `{...}` (brackets and literals) |
| 2 | `x[i]`, `x[a:b]`, `f(...)`, `x.attr` |
| 3 | `await x` |
| 4 | `**` |
| 5 | `+x`, `-x`, `~x` |
| 6 | `*`, `@`, `/`, `//`, `%` |
| 7 | `+`, `-` |
| 8 | `<<`, `>>` |
| 9 | `&` |
| 10 | `^` |
| 11 | `\|` |
| 12 | `in`, `not in`, `is`, `is not`, `<`, `<=`, `>`, `>=`, `!=`, `==` |
| 13 | `not x` |
| 14 | `and` |
| 15 | `or` |
| 16 | `a if cond else b` |
| 17 | `lambda` |
| 18 | `:=` |

## Examples

```python
print(2 + 3 * 4)
print((2 + 3) * 4)
print(-2 ** 2)
print(2 ** 3 ** 2)
print(not 1 == 2)
print(True or False and False)
```

```output
14
20
-4
512
True
True
```

- `-2 ** 2` is `-(2 ** 2)`: `**` beats the minus sign.
- `2 ** 3 ** 2` is `2 ** 9`: `**` groups from the right.
- `not 1 == 2` is `not (1 == 2)`.
- `True or False and False` is `True or (False and False)`.

## The practical rule

You don't need to memorise this table. When you're not sure, **add brackets**. They make the order clear and cost nothing.
