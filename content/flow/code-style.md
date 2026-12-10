---
title: Code style (PEP 8)
summary: The naming, layout and habits that make Python code easy to read, and the tools that apply them.
order: 29
aliases: [PEP 8, style guide, naming conventions, Zen of Python]
related: [docstring, indentation, Type hints]
status: draft
---
Code is read far more often than it's written, by other people and by you later on. PEP 8 is Python's official style guide. When you follow it, your code looks like everyone else's, so it's easy to read.

## Naming

| Thing | Style | Example |
|---|---|---|
| variables, functions | `snake_case` | `total_price`, `get_user()` |
| classes | `CapWords` | `ShoppingCart` |
| constants | `UPPER_CASE` | `MAX_SIZE = 100` |
| internal | leading `_` | `_cache` |
| clash with a keyword | trailing `_` | `class_`, `type_` |

A name should say what something **is** or **does**: `seconds_left`, not `s` or `data2`. Short names like `i` or `x` are fine for tiny loops.

## Layout

- 4 spaces per indent, never tabs.
- Lines up to about 79–99 characters. Break long lines inside brackets.
- Two blank lines between top-level functions and classes. One between methods.
- Spaces around operators and after commas: `x = a + b`, `f(a, b)`. No spaces in keyword arguments: `f(a, key=1)`.
- Imports at the top, one per line: standard library first, then third-party, then your own.

```python
def total_cost(prices, tax_rate=0.2):
    """Return the total of prices, including tax."""
    subtotal = sum(prices)
    return round(subtotal * (1 + tax_rate), 2)

print(total_cost([10, 5.5]))
```

```output
18.6
```

## Pythonic habits

```python
items = ["a", "b"]
value = None
if items:                     # not: if len(items) > 0
    print("has items")
if value is None:             # not: if value == None
    print("no value")
for i, item in enumerate(items):   # not: for i in range(len(items))
    print(i, item)
```

```output
has items
no value
0 a
1 b
```

## Let tools do it

You don't have to memorise PEP 8. Formatters fix the layout for you, and linters point out problems:

- **ruff**: a very fast linter and formatter (`ruff check .`, `ruff format .`).
- **black**: the original formatter, with almost no settings to choose.

Turn on "format on save" in your editor, and you won't have to think about spacing.

## The Zen of Python

```python
import this
```

```output
The Zen of Python, by Tim Peters

Beautiful is better than ugly.
Explicit is better than implicit.
Simple is better than complex.
Complex is better than complicated.
Flat is better than nested.
Sparse is better than dense.
Readability counts.
Special cases aren't special enough to break the rules.
Although practicality beats purity.
Errors should never pass silently.
Unless explicitly silenced.
In the face of ambiguity, refuse the temptation to guess.
There should be one-- and preferably only one --obvious way to do it.
Although that way may not be obvious at first unless you're Dutch.
Now is better than never.
Although never is often better than *right* now.
If the implementation is hard to explain, it's a bad idea.
If the implementation is easy to explain, it may be a good idea.
Namespaces are one honking great idea -- let's do more of those!
```

"Readability counts" and "Explicit is better than implicit" sum up most of it.
