---
title: Inheritance
summary: Make a class that reuses and extends another class, with super() and overriding.
order: 18
aliases: [subclass, super, overriding, MRO]
related: [Classes, super(), isinstance(), issubclass(), Abstract classes & protocols]
status: draft
---
A **subclass** starts with everything its **parent** class has. It can add to it or change it. Use inheritance when the new class is a more specific kind of the old one: a `Cat` *is an* `Animal`.

```python
class Animal:
    def __init__(self, name):
        self.name = name
    def speak(self):
        return "..."
    def intro(self):
        return f"{self.name} says {self.speak()}"

class Cat(Animal):
    def speak(self):
        return "meow"

class Dog(Animal):
    def speak(self):
        return "woof"

for pet in [Cat("Tom"), Dog("Rex"), Animal("Generic")]:
    print(pet.intro())
```

```output
Tom says meow
Rex says woof
Generic says ...
```

`intro` is written once, in `Animal`, but each subclass **overrides** `speak`. Python looks for a method on the object's own class first, then on its parent, and so on up.

## `super()`

[[super()]] calls the parent's version of a method. You almost always need it in `__init__`, so the parent can set up its part:

```python
class Animal:
    def __init__(self, name):
        self.name = name

class Dog(Animal):
    def __init__(self, name, breed):
        super().__init__(name)
        self.breed = breed

d = Dog("Rex", "collie")
print(d.name, d.breed)
```

```output
Rex collie
```

If you leave out `super().__init__(name)`, `d.name` won't exist.

## Checking the family

```python
class Animal: pass
class Dog(Animal): pass

d = Dog()
print(isinstance(d, Dog), isinstance(d, Animal))
print(issubclass(Dog, Animal), issubclass(Animal, Dog))
print([cls.__name__ for cls in Dog.__mro__])
```

```output
True True
True False
['Dog', 'Animal', 'object']
```

Every class inherits from `object` in the end. `__mro__` ("method resolution order") is the list of classes Python searches, in order, when it looks up a method.

## Multiple inheritance and mixins

A class can have more than one parent. A common, safe use is a small **mixin** that adds one ability:

```python
class JsonMixin:
    def to_json(self):
        import json
        return json.dumps(self.__dict__)

class User(JsonMixin):
    def __init__(self, name):
        self.name = name

print(User("ana").to_json())
```

```output
{"name": "ana"}
```

## Composition is often better

When the relationship is "**has a**" rather than "**is a**", store the other object as an attribute instead. A `Car` has an `Engine`; it isn't one. Deep inheritance trees are hard to follow, so use composition unless the "is a" is clear.
