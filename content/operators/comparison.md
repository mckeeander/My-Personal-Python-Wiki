---
title: Comparison operators
summary: == != < > <= >= compare two values and return True or False. They can be chained.
aliases: [comparison, comparisons, "==", "!=", "<", ">", "<=", ">="]
related: [bool, is, Logical operators, sorted()]
order: 2
status: draft
---
| Operator | True when |
|---|---|
| `==` | equal values |
| `!=` | different values |
| `<` / `>` | less than / greater than |
| `<=` / `>=` | less or equal / greater or equal |

```python
print(3 == 3.0, 3 != 4, 2 < 5, 5 <= 5)
```

```output
True True True True
```

## Chaining

`a < b < c` means `a < b and b < c`, but `b` is only evaluated once.

```python
age = 25
print(18 <= age < 65)
print(1 < 3 > 2)
```

```output
True
True
```

## Comparing different types

`==` between unrelated types is `False`. Ordering (`<`) between unrelated types raises an error.

```python
print(1 == "1", 1 == 1.0 == True)
print(1 < "2")
```

```output
False True
Traceback (most recent call last):
  File "<string>", line 2, in <module>
TypeError: '<' not supported between instances of 'int' and 'str'
```

## Strings, lists and tuples compare item by item

They compare like words in a dictionary: the first difference decides. For strings, that means comparing character codes, so capitals come before lower case.

```python
print("apple" < "banana", "Zoo" < "apple")
print([1, 2, 3] < [1, 3], (2, "a") < (2, "b"))
print("10" < "9")
```

```output
True True
True True
True
```

`"10" < "9"` is `True` because `"1"` comes before `"9"`. To compare numbers stored as text, convert them first.

## `==` vs `is`

`==` compares **values**. [[is]] compares **identity**. Use `==` for values, and use `is` only for `None`.

## Gotcha: floats

`0.1 + 0.2 == 0.3` is `False` because of rounding. Use `math.isclose()` instead. Also, `nan` isn't equal to anything, not even itself.

Your own classes control these with `__eq__`, `__lt__` and the others. `functools.total_ordering` fills in the rest when you write `__eq__` and one ordering method.
