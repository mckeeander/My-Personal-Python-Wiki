---
title: duck typing
summary: Caring about what an object can do, not what type it is. "If it quacks like a duck..."
related: [EAFP, isinstance(), hasattr()]
status: draft
---
**Duck typing** means writing code that works with any object that has the methods it needs, without checking the object's type. "If it walks like a duck and quacks like a duck, it's a duck."

```python
class Duck:
    def speak(self):
        return "quack"

class Robot:
    def speak(self):
        return "beep"

for thing in [Duck(), Robot()]:
    print(thing.speak())
```

```output
quack
beep
```

The loop doesn't care that `Robot` isn't a duck. It only needs `.speak()`. Python's built-ins work this way too: `for` accepts anything iterable, and `len()` accepts anything with `__len__`.
