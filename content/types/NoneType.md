---
title: NoneType
summary: The type whose only value is None.
related: [None, is, bool]
order: 7
status: draft
---
`NoneType` is the type of [[None]], and `None` is its only value. You'll mostly see the name in error messages.

```python
print(type(None))
print(type(None)() is None)
```

```output
<class 'NoneType'>
True
```

Since 3.10 you can also get it as `types.NoneType`.

## In error messages

When a value turns out to be `None` when you didn't expect it, the error usually mentions `NoneType`. To fix it, find out why the value is `None`. Often it's a function that's missing a `return`.

```python
def find_user(name):
    if name == "ana":
        return {"name": "Ana"}

user = find_user("ben")
print(user["name"])
```

```output
Traceback (most recent call last):
  File "<string>", line 6, in <module>
TypeError: 'NoneType' object is not subscriptable
```

## In type hints

`X | None` (or `Optional[X]`) means "an X, or None".

```python
def find(name: str) -> dict | None:
    return None

print(find("x"))
```

```output
None
```
