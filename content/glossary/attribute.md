---
title: attribute
summary: A named value attached to an object, reached with a dot: obj.name.
aliases: [attributes]
related: [method, object, getattr(), setattr()]
status: draft
---
An **attribute** is anything you reach with a dot after an object. Data attributes hold values; methods are attributes that happen to be functions.

```python
class Dog:
    def __init__(self, name):
        self.name = name

rex = Dog("Rex")
print(rex.name)
print("hello".upper)
```

```output
Rex
<built-in method upper of str object at 0x...>
```

`rex.name` is a data attribute. `"hello".upper` (no brackets) is a method attribute; add `()` to call it. Trying to use one that doesn't exist raises `AttributeError`.
