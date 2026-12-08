---
title: argument
summary: A value you pass to a function when you call it.
aliases: [arguments, args]
related: [parameter, function, def]
status: draft
---
An **argument** is the actual value handed to a function in a call. In `round(3.14159, 2)`, the arguments are `3.14159` and `2`.

- **Positional** arguments are matched by order: `area(3, 4)`.
- **Keyword** arguments are matched by name: `area(width=3, height=4)`.

```python
def area(width, height):
    return width * height

print(area(3, 4), area(height=4, width=3))
```

```output
12 12
```

The names in the function's definition (`width`, `height`) are its [[parameter|parameters]]. People often use the two words loosely, but strictly: parameters are the slots, arguments are what fills them.
