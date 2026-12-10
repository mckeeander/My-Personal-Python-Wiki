---
title: issubclass()
summary: Returns True if one class inherits from another (or is the same class).
signature: issubclass(class, classinfo)
related: [isinstance(), type(), super(), object()]
status: draft
---
[[isinstance()]] asks about an object. `issubclass()` asks about a **class**: does it inherit from this other class?

```python
class Animal: pass
class Dog(Animal): pass
class Puppy(Dog): pass

print(issubclass(Puppy, Animal))
print(issubclass(Animal, Dog))
print(issubclass(Dog, Dog))
```

```output
True
False
True
```

A class counts as a subclass of itself.

## Built-in family trees

Every class inherits from `object`, and the exception classes form a big tree:

```python
print(issubclass(bool, int))
print(issubclass(int, object))
print(issubclass(KeyError, LookupError))
print(issubclass(KeyError, (ValueError, LookupError)))
```

```output
True
True
True
True
```

## Gotcha: pass the class, not an instance

```python
issubclass(5, int)
```

```output
Traceback (most recent call last):
  File "<string>", line 1, in <module>
TypeError: issubclass() arg 1 must be a class
```
