---
title: parameter
summary: A name in a function definition that receives an argument when the function is called.
aliases: [parameters]
related: [argument, def, function]
status: draft
---
A **parameter** is a variable listed in a function's `def` line. When the function is called, each parameter is set to the matching argument.

```python
def greet(name, greeting="Hello", *others, loud=False, **options):
    return name, greeting, others, loud, options

print(greet("Ana", "Hi", "x", "y", loud=True, colour="green"))
```

```output
('Ana', 'Hi', ('x', 'y'), True, {'colour': 'green'})
```

| Kind | Example | Receives |
|---|---|---|
| normal | `name` | one argument, by position or keyword |
| default | `greeting="Hello"` | optional; uses the default if missing |
| `*args` | `*others` | any extra positional arguments, as a tuple |
| keyword-only | `loud=False` (after `*`) | only by keyword |
| `**kwargs` | `**options` | any extra keyword arguments, as a dict |

A `/` in a signature, like `sum(iterable, /, start=0)`, means everything before it is positional-only.
