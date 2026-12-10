---
title: class attribute
summary: A variable defined in the class body, shared by every instance.
aliases: [class attributes, class variable, class variables, instance attribute, instance attributes]
related: [Classes, attribute]
status: draft
---
A **class attribute** is assigned in the class body, not on `self`. Every instance shares it. An **instance attribute** is set on `self` and belongs to one object.

```python
class Dog:
    legs = 4
    def __init__(self, name):
        self.name = name

a, b = Dog("Rex"), Dog("Fido")
print(a.legs, b.legs, a.name, b.name)
```

```output
4 4 Rex Fido
```

Don't use a mutable class attribute (like `tricks = []`) for data each object should have its own copy of. Every instance would share one list. See [[Classes]].
