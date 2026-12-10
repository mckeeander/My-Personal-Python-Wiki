---
title: metaclass
summary: The class of a class. type is the default metaclass.
aliases: [metaclasses]
related: [type(), "Descriptors & class creation"]
status: draft
---
Classes are objects too, so they have a class. That class is a **metaclass**. The default one is [[type()|type]]:

```python
class Dog:
    pass

print(type(Dog))
```

```output
<class 'type'>
```

A custom metaclass can change how classes are built. Frameworks and the `abc` module use them, but you'll rarely need one: `__init_subclass__` and class decorators cover most cases. See [[Descriptors & class creation]].
