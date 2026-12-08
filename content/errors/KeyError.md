---
title: KeyError
summary: Raised when you look up a dictionary key that isn't there.
signature: KeyError(key)
related: [dict, IndexError, LookupError, try]
parent: LookupError
status: draft
---
`KeyError` means you asked a dict (or another mapping) for a key it doesn't contain. The error message shows the missing key.

```python
ages = {"Ana": 31, "Ben": 27}
print(ages["Cal"])
```

```output
Traceback (most recent call last):
  File "<string>", line 2, in <module>
KeyError: 'Cal'
```

It's a subclass of `LookupError`, alongside [[IndexError]].

## How to fix it

**1. Check first** with `in`:

```python
ages = {"Ana": 31}
if "Cal" in ages:
    print(ages["Cal"])
else:
    print("no age for Cal")
```

```output
no age for Cal
```

**2. Use `.get()`**, which returns a default instead of raising:

```python
ages = {"Ana": 31}
print(ages.get("Cal"))
print(ages.get("Cal", 0))
```

```output
None
0
```

**3. Catch it** with [[try]] when a missing key is truly unusual:

```python
ages = {"Ana": 31}
try:
    print(ages["Cal"])
except KeyError as err:
    print("missing key:", err)
```

```output
missing key: 'Cal'
```

## Common causes

- A typo or different capitalisation: `"cal"` is not `"Cal"`.
- The key is a different type: `1` and `"1"` are different keys.
- Reading a key before it was ever added.
