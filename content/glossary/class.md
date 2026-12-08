---
title: class
summary: A blueprint for creating objects that share the same kind of data and behaviour.
aliases: [classes]
related: [object, instance, method, attribute]
status: draft
---
A **class** defines a new type of object. It says what data each object holds and what methods it has. Every value in Python has a class: `5` is an `int`, `"hi"` is a `str`.

```python
class Counter:
    def __init__(self):
        self.count = 0
    def tick(self):
        self.count += 1

c = Counter()
c.tick()
c.tick()
print(c.count, type(c).__name__)
```

```output
2 Counter
```

Calling the class (`Counter()`) creates an *instance*. You write classes with the [[class]] keyword.
