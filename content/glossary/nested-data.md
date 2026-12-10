---
title: nested data
summary: Containers inside containers, like a list of dicts or a dict of lists.
aliases: [nested list, nested dict]
related: [shallow copy, json]
status: draft
---
**Nested data** is a container that holds other containers, like the data you get from [[json]]. You reach inner values by chaining indexes or keys:

```python
user = {"name": "Ana", "pets": [{"kind": "cat", "age": 3}]}
print(user["pets"][0]["kind"])
```

```output
cat
```

Copying nested data with `.copy()` only copies the outer container. The inner ones are shared. See [[shallow copy]].
