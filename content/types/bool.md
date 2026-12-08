---
title: bool
summary: The type of True and False, used for every yes/no answer in Python.
aliases: [boolean, booleans]
related: [True, False, bool(), and, or, not]
order: 4
status: draft
---
`bool` has exactly two values, [[True]] and [[False]]. Comparisons, `in`, `isinstance()` and many methods return bools.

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
| `<` `<=` `>` `>=` | ordering |
| `is` `is not` | same object |
| `in` `not in` | membership |

Comparisons can be chained: `0 <= x < 10` means `0 <= x and x < 10`.

## `bool` is a subclass of `int`

`True == 1` and `False == 0`, so bools work in arithmetic. That's useful for counting.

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

Every value can be used where a bool is expected; Python asks it for its truthiness. [[bool()]] shows you the answer, and the [[truthy]] glossary entry lists the rules.
