---
title: setattr()
summary: Sets an attribute on an object using the attribute's name as a string.
signature: setattr(object, name, value)
related: [getattr(), hasattr(), delattr(), vars()]
status: draft
---
`setattr(obj, "name", value)` does the same as `obj.name = value`, except the name is a string, so it can come from data.

```python
class Profile:
    pass

p = Profile()
setattr(p, "name", "Ana")
p.age = 31
print(p.name, p.age)
```

```output
Ana 31
```

## Filling an object from a dict

```python
class Config:
    pass

settings = {"theme": "green", "font_size": 14, "autosave": True}
c = Config()
for key, value in settings.items():
    setattr(c, key, value)
print(c.theme, c.font_size, c.autosave)
```

```output
green 14 True
```

## When not to use it

If you're making up attribute names while the program runs and never write them as `obj.name` in code, a plain dict is usually simpler. Use `setattr` when the attributes are real and fixed, but data decides which one to set.
