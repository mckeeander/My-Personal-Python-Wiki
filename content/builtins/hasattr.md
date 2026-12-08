---
title: hasattr()
summary: Returns True if an object has an attribute with the given name.
signature: hasattr(object, name)
related: [getattr(), setattr(), delattr(), callable()]
status: draft
---
`hasattr(obj, "name")` checks whether `obj.name` would work. It actually tries to get the attribute, and returns `False` if that raises `AttributeError`.

```python
class Bird:
    def fly(self):
        return "flap"

class Penguin:
    def swim(self):
        return "splash"

for animal in [Bird(), Penguin()]:
    if hasattr(animal, "fly"):
        print(type(animal).__name__, "can fly:", animal.fly())
    else:
        print(type(animal).__name__, "can't fly")
```

```output
Bird can fly: flap
Penguin can't fly
```

## Look before you leap, or ask forgiveness?

Checking first (`hasattr`) is one style. Python code often prefers the other: just try it and handle the error. That's called *EAFP*, "easier to ask forgiveness than permission".

```python
class Penguin:
    pass

try:
    Penguin().fly()
except AttributeError:
    print("no fly method")
```

```output
no fly method
```

Both are fine; EAFP avoids checking twice and is common in Python. [[getattr()]] with a default is a third option.
