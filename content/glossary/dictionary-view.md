---
title: dictionary view
summary: The live objects returned by dict.keys(), .values() and .items().
aliases: [dict view, dictionary views, view object]
related: [dict]
status: draft
---
`d.keys()`, `d.values()` and `d.items()` return **views**, not lists. A view doesn't copy anything. It shows the dict's current contents, so it changes when the dict changes.

```python
d = {"a": 1}
keys = d.keys()
d["b"] = 2
print(keys)
print(list(keys))
```

```output
dict_keys(['a', 'b'])
['a', 'b']
```

Wrap a view in `list()` when you need a fixed copy, for example to change the dict while looping. See [[dict]].
