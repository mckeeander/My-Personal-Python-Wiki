---
title: type()
summary: Returns an object's class. With three arguments, it creates a new class.
signature: type(object)
related: [isinstance(), object(), issubclass(), dir()]
status: draft
---
`type(x)` tells you what kind of thing `x` is.

```python
print(type(42))
print(type("hi"))
print(type([1, 2]).__name__)
print(type(None))
```

```output
<class 'int'>
<class 'str'>
list
<class 'NoneType'>
```

`.__name__` gives just the name, without the `<class '...'>` wrapper.

## Checking types: prefer `isinstance()`

`type(x) == int` ignores inheritance. [[isinstance()]] is almost always the better check.

```python
print(type(True) == int)
print(isinstance(True, int))
```

```output
False
True
```

## Classes are objects too

A class is itself an object, and its type is `type`. That's why `type` is called a *metaclass*: the class that classes are made from.

```python
print(type(int))
print(type(type))
```

```output
<class 'type'>
<class 'type'>
```

## Making a class with three arguments

`type(name, bases, attributes)` builds a class on the fly. These two are the same:

```python
class Dog:
    sound = "woof"

Cat = type("Cat", (), {"sound": "meow"})
print(Dog.sound, Cat.sound, Cat.__name__)
```

```output
woof meow Cat
```

You'll rarely need this form, but it shows that `class` statements are just a nicer way of calling `type`.
