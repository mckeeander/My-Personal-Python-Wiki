---
title: Identity and membership operators
summary: is / is not check for the same object. in / not in check whether a container holds a value.
aliases: [identity operators, membership operators, "is not", "not in"]
related: [is, in, id(), Comparison operators]
order: 6
status: draft
---
| Operator | Question it asks |
|---|---|
| `a is b` | are these the **same object**? |
| `a is not b` | are these different objects? |
| `x in c` | is `x` one of the items in `c`? |
| `x not in c` | is `x` missing from `c`? |

```python
a = [1, 2]
b = a
print(a is b, a is [1, 2], a == [1, 2])
print(2 in a, 5 not in a)
```

```output
True False True
True True
```

## What `in` checks for each type

| Container | `x in c` checks |
|---|---|
| list, tuple, range | items (one by one, except range) |
| str | substrings |
| dict | **keys** |
| set, frozenset | items (instant, by hash) |

```python
print("ell" in "hello", "Ana" in {"Ana": 31}, 31 in {"Ana": 31})
```

```output
True True False
```

## Your own classes

`in` calls `__contains__`. If that's missing, Python loops over the object with `__iter__` instead. `is` can't be customised: identity is always identity.

See [[is]] and [[in]] for more examples and gotchas.
