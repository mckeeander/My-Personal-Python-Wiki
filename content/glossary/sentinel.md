---
title: sentinel
summary: A special marker value that signals "nothing here" or "stop", chosen so it can't be confused with real data.
aliases: [sentinel value]
related: [None, object(), iter()]
status: draft
---
A **sentinel** is a value used as a signal rather than as data. `None` is the most common one: "no value was given". When `None` *could* be real data, people make a unique sentinel with `object()`.

```python
_MISSING = object()

def lookup(d, key, default=_MISSING):
    if key in d:
        return d[key]
    if default is _MISSING:
        raise KeyError(key)
    return default

print(lookup({"a": None}, "a"))
print(lookup({}, "b", "fallback"))
```

```output
None
fallback
```

Sentinels also mark the end of data, like an empty string from `file.read()` at end of file, or the second argument of `iter(func, sentinel)`.
