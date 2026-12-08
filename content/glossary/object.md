---
title: object
summary: Any value in Python. Every object has a type, an identity and a value.
aliases: [objects]
related: [class, instance, identity, object()]
status: draft
---
In Python, **everything is an object**: numbers, strings, lists, functions, classes, even modules. Each object has:

- a **type** (its class), from `type(x)`,
- an **identity** that never changes while it exists, from `id(x)`,
- a **value**, which may or may not be changeable (mutable or immutable).

```python
for thing in [42, "hi", len, int]:
    print(type(thing).__name__)
```

```output
int
str
builtin_function_or_method
type
```

Variables don't hold objects; they're names that *refer* to objects. Two names can refer to the same object.
