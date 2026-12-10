---
title: class
summary: Defines a new class: a blueprint for making objects that bundle data and behaviour.
signature: class Name(Base):
related: [def, super(), object(), property()]
status: draft
---
A class describes a kind of object: what data each one holds (attributes) and what it can do (methods). Calling the class makes a new object, called an *instance*.

```python
class Dog:
    def __init__(self, name):
        self.name = name

    def speak(self):
        return f"{self.name} says woof"

rex = Dog("Rex")
fido = Dog("Fido")
print(rex.speak())
print(fido.name)
```

```output
Rex says woof
Fido
```

- `__init__` runs when a new instance is made. It sets up the instance's data.
- `self` is the instance the method was called on. Python passes it for you: `rex.speak()` becomes `Dog.speak(rex)`.

## Class attributes vs instance attributes

Attributes set on `self` belong to one object. Attributes written in the class body are shared by all instances.

```python
class Dog:
    species = "canine"
    def __init__(self, name):
        self.name = name

a, b = Dog("A"), Dog("B")
print(a.species, b.species, a.name, b.name)
```

```output
canine canine A B
```

## Inheritance

Put a base class in brackets to inherit its attributes and methods. Then add new ones or override them.

```python
class Animal:
    def speak(self):
        return "..."
    def intro(self):
        return "I say " + self.speak()

class Cat(Animal):
    def speak(self):
        return "meow"

print(Cat().intro())
```

```output
I say meow
```

`intro` came from `Animal`, but it called `Cat`'s `speak`.

## Gotcha: forgetting `self`

```python
class Counter:
    def increment():
        pass

Counter().increment()
```

```output
Traceback (most recent call last):
  File "<string>", line 5, in <module>
TypeError: Counter.increment() takes 0 positional arguments but 1 was given
```

The "1 was given" is the instance that Python passed for you.
