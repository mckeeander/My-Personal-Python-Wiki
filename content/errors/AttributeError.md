---
title: AttributeError
summary: Raised when you use an attribute or method an object doesn't have.
parent: Exception
related: [getattr(), hasattr(), NoneType, dir()]
status: draft
---
`obj.name` raises `AttributeError` when `obj` has no attribute called `name`.

```python
items = [3, 1, 2]
items.apend(4)
```

```output
Traceback (most recent call last):
  File "<string>", line 2, in <module>
AttributeError: 'list' object has no attribute 'apend'. Did you mean: 'append'?
```

The "Did you mean" hint (3.10+) appears when there's a name with a similar spelling. It can't help when the name is completely different: `items.push(4)` (a JavaScript habit) only says `'list' object has no attribute 'push'`.

## The NoneType version

The most common form is a variable that's `None` when you expected an object. Often a function returned nothing, or you used the result of a method like `sort()`, which returns `None`.

```python
names = ["b", "a"].sort()
names.upper()
```

```output
Traceback (most recent call last):
  File "<string>", line 2, in <module>
AttributeError: 'NoneType' object has no attribute 'upper'
```

## How to fix it

- Check the spelling and the type: [[dir()]] lists what's available.
- If it says `NoneType`, find where the value became `None`.
- For optional attributes, use `getattr(obj, "name", default)` or [[hasattr()]].
