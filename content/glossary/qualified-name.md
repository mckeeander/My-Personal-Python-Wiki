---
title: qualified name
summary: A dotted name showing where something lives, like Dog.speak or os.path.join.
aliases: [__qualname__, dotted name, fully qualified name]
related: [Special attributes]
status: draft
---
A **qualified name** includes the path to something, not just its own name. A method `speak` in class `Dog` has the qualified name `Dog.speak`. Python stores it in `__qualname__`:

```python
class Dog:
    def speak(self):
        pass

print(Dog.speak.__name__, Dog.speak.__qualname__)
```

```output
speak Dog.speak
```

The same idea applies to modules: `os.path.join` is the qualified name of `join`.
