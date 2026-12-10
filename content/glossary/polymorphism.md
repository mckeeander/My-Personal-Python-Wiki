---
title: polymorphism
summary: Different types answering the same method call in their own way.
aliases: [polymorphic]
related: [duck typing, Inheritance]
status: draft
---
**Polymorphism** means one piece of code can work with objects of different types, as long as they share the methods it calls. Each type does its own thing:

```python
class Cat:
    def speak(self):
        return "meow"

class Dog:
    def speak(self):
        return "woof"

for pet in [Cat(), Dog()]:
    print(pet.speak())
```

```output
meow
woof
```

In Python this usually comes from [[duck typing]] or [[Inheritance]]. Built-ins work this way too: `len()` works on strings, lists and dicts.
