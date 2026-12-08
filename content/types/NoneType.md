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

Since 3.10 it's also available as `types.NoneType`.

## In error messages

When something unexpectedly turned out to be `None`, the error usually mentions `NoneType`. The fix is to find out why the value is `None`, often a function that forgot to `return`.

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

`X | None` (or `Optional[X]`) says "an X, or None".

```python
def find(name: str) -> dict | None:
    return None

print(find("x"))
```

```output
None
```
