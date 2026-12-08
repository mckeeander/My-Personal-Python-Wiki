---
title: staticmethod()
summary: Makes a method that gets neither self nor cls; a plain function living inside a class.
signature: @staticmethod
related: [classmethod(), property()]
status: draft
---
A `@staticmethod` is an ordinary function that happens to be defined inside a class. It gets no automatic first argument, so it can't see the instance or the class. You call it through the class (or an instance).

```python
class Temperature:
    @staticmethod
    def c_to_f(celsius):
        return celsius * 9 / 5 + 32

print(Temperature.c_to_f(100))
print(Temperature().c_to_f(0))
```

```output
212.0
32.0
```

## The three kinds of method

| Kind | First argument | Use it when the method needs... |
|---|---|---|
| normal method | `self` (the instance) | the object's data |
| `@classmethod` | `cls` (the class) | the class, e.g. to build new instances |
| `@staticmethod` | nothing | neither; it just belongs with the class |

## Should it be a static method at all?

Often a plain function at the top of the module is simpler. Static methods make sense when the function is closely tied to the class and you want it found there, or so subclasses can override it.
