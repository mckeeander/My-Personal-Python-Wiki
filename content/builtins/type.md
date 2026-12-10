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

`.__name__` gives only the name, without the `<class '...'>` around it.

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

A class is also an object, and its type is `type`. That's why `type` is called a *metaclass*: the class that classes are made from.

```python
print(type(int))
print(type(type))
```

```output
<class 'type'>
<class 'type'>
```

## Making a class with three arguments

`type(name, bases, attributes)` builds a class while the program runs. These two do the same thing:

```python
class Dog:
    sound = "woof"

Cat = type("Cat", (), {"sound": "meow"})
print(Dog.sound, Cat.sound, Cat.__name__)
```

```output
woof meow Cat
```

You'll rarely need this form. It shows that a `class` statement is a cleaner way of calling `type`.
