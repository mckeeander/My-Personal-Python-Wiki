---
title: delattr()
summary: Deletes an attribute from an object, using the attribute's name as a string.
signature: delattr(object, name)
related: [getattr(), setattr(), hasattr(), vars()]
status: draft
---
`delattr(obj, "name")` does the same as `del obj.name`. The difference is that the name is a string, so it can come from a variable.

```python
class Settings:
    pass

s = Settings()
s.theme = "dark"
s.volume = 7
print(vars(s))

delattr(s, "theme")
print(vars(s))
```

```output
{'theme': 'dark', 'volume': 7}
{'volume': 7}
```

## Gotcha: the attribute must exist

```python
class Box:
    pass

delattr(Box(), "lid")
```

```output
Traceback (most recent call last):
  File "<string>", line 4, in <module>
AttributeError: 'Box' object has no attribute 'lid'
```

Check with [[hasattr()]] first if it might not be there. `delattr` is one of four related tools: [[getattr()]] reads, [[setattr()]] writes, [[hasattr()]] checks, and `delattr` removes.
