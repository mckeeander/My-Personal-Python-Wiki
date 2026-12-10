---
title: isinstance()
summary: Returns True if an object is an instance of a class (or of a subclass of it).
signature: isinstance(object, classinfo)
related: [type(), issubclass(), callable()]
status: draft
---
`isinstance(x, SomeClass)` checks whether `x` is a `SomeClass`, or a kind of one. It's the right way to check types.

```python
print(isinstance(5, int))
print(isinstance("5", int))
print(isinstance(5, (int, float)))
print(isinstance(2.5, int | float))
```

```output
True
False
True
True
```

A tuple of classes (or `int | float`, Python 3.10+) means "any of these".

## `isinstance()` vs `type() ==`

`isinstance` follows inheritance. Comparing with [[type()]] doesn't. Usually you want inheritance followed.

```python
class Animal: pass
class Dog(Animal): pass

rex = Dog()
print(isinstance(rex, Animal))
print(type(rex) == Animal)
```

```output
True
False
```

## Gotcha: `bool` is an `int`

`True` and `False` are instances of `int`. This surprises people who check for numbers.

```python
print(isinstance(True, int))
value = True
print(isinstance(value, int) and not isinstance(value, bool))
```

```output
True
False
```

Python style usually prefers *duck typing* (use the object and handle errors) over lots of type checks. When you do need a check, `isinstance` is the right tool.
