---
title: bool
summary: The type of True and False. Every yes/no answer in Python is a bool.
aliases: [boolean, booleans]
related: [True, False, bool(), and, or, not]
order: 4
status: draft
---
`bool` has two values: [[True]] and [[False]]. Comparisons, `in`, `isinstance()` and many methods return bools.

```python
print(type(True))
print(5 > 3, "x" in "abc", "abc".isalpha())
```

```output
<class 'bool'>
True False True
```

## Comparison operators

| Operator | Meaning |
|---|---|
| `==` `!=` | equal, not equal |
| `<` `<=` `>` `>=` | order |
| `is` `is not` | same object |
| `in` `not in` | membership |

You can chain comparisons: `0 <= x < 10` means `0 <= x and x < 10`.

## `bool` is a subclass of `int`

`True == 1` and `False == 0`, so bools work in arithmetic. This is useful for counting.

```python
print(issubclass(bool, int))
words = ["apple", "Fig", "kiwi", "Plum"]
print(sum(w[0].isupper() for w in words))
```

```output
True
2
```

## Truthiness

Any value can be used where a bool is expected. Python asks the value whether it's truthy. [[bool()]] shows you the answer, and the [[truthy]] glossary entry lists the rules.
