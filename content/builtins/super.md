---
title: super()
summary: Calls a method from the parent class, typically to extend it rather than replace it.
signature: super()
related: [classmethod(), issubclass(), object(), type()]
status: draft
---
When a subclass overrides a method, the parent's version is hidden. `super()` reaches past the override to call the parent's version, so you can **add to** its behaviour instead of rewriting it.

```python
class Animal:
    def __init__(self, name):
        self.name = name

class Dog(Animal):
    def __init__(self, name, breed):
        super().__init__(name)
        self.breed = breed

rex = Dog("Rex", "collie")
print(rex.name, rex.breed)
```

```output
Rex collie
```

Without the `super().__init__(name)` line, `rex.name` would never be set.

## Extending any method

```python
class Logger:
    def save(self, item):
        return f"saved {item}"

class TimedLogger(Logger):
    def save(self, item):
        result = super().save(item)
        return result + " (timed)"

print(TimedLogger().save("notes"))
```

```output
saved notes (timed)
```

## Why `super()` and not the parent's name?

You could write `Animal.__init__(self, name)`, but `super()` follows the class's method resolution order. That keeps things working if you rename the parent or use multiple inheritance, where several parents each need their turn.

```python
class A:
    def hi(self):
        return ["A"]
class B(A):
    def hi(self):
        return ["B"] + super().hi()
class C(A):
    def hi(self):
        return ["C"] + super().hi()
class D(B, C):
    def hi(self):
        return ["D"] + super().hi()

print(D().hi())
```

```output
['D', 'B', 'C', 'A']
```

Every class runs exactly once, in the order shown by `D.__mro__`.
