---
title: dynamic typing
summary: Types belong to values, not to names, so a variable can refer to any type.
aliases: [dynamically typed, strong typing, strongly typed, static typing, statically typed]
related: [Type hints, variable]
status: draft
---
In Python, a **variable** has no fixed type. The *value* it refers to has a type, and the same name can refer to an `int` now and a `str` later. That's **dynamic typing**. Languages like Java and C, where each variable is declared with one type, are *statically typed*.

```python
x = 5
print(type(x).__name__)
x = "five"
print(type(x).__name__)
```

```output
int
str
```

Python is also **strongly typed**: it won't quietly convert between types, so `"5" + 5` is a `TypeError`. [[Type hints]] add optional type checking on top.
