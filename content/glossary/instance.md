---
title: instance
summary: One particular object made from a class.
aliases: [instances]
related: [class, object, isinstance()]
status: draft
---
An **instance** is a single object created from a class. The class is the blueprint. Each instance is one thing built from it, with its own data.

```python
class Dog:
    def __init__(self, name):
        self.name = name

a = Dog("Rex")
b = Dog("Fido")
print(a.name, b.name)
print(isinstance(a, Dog))
```

```output
Rex Fido
True
```

`a` and `b` are both instances of `Dog`. "Object" and "instance" mean almost the same thing. "Instance" puts the focus on *which class* it came from.
