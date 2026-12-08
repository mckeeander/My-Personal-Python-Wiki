---
title: format()
summary: Formats a single value as a string using a format spec like ".2f" or ">10".
signature: format(value, format_spec='')
related: [str(), repr(), round(), bin(), hex()]
status: draft
---
`format()` turns a value into text following a small *format spec* language. It's the same language used after the colon in f-strings: `format(x, ".2f")` gives the same result as `f"{x:.2f}"`.

```python
print(format(3.14159, ".2f"))
print(format(1234567, ","))
print(format(0.256, ".1%"))
print(format(255, "x"))
```

```output
3.14
1,234,567
25.6%
ff
```

## Width and alignment

A number sets the width; `<`, `>` and `^` align left, right and centre. A character before the arrow fills the space.

```python
print("[" + format("hi", "<6") + "]")
print("[" + format("hi", ">6") + "]")
print("[" + format("hi", "*^6") + "]")
print("[" + format(42, "05") + "]")
```

```output
[hi    ]
[    hi]
[**hi**]
[00042]
```

## Common specs

| Spec | Meaning | `format(1234.5, spec)` |
|---|---|---|
| `.2f` | fixed point, 2 decimals | `1234.50` |
| `,.2f` | with thousands separators | `1,234.50` |
| `e` | scientific notation | `1.234500e+03` |
| `>10` | right-align in 10 spaces | `    1234.5` |
| `.0f` | no decimals (rounds) | `1234` |

In practice you'll write f-strings far more than calling `format()` directly, but it's the same mini-language.
