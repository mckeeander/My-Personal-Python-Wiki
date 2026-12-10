---
title: identifier
summary: A name in code: a variable, function, class or module name.
aliases: [identifiers]
related: [variable, keyword, snake_case]
status: draft
---
An **identifier** is any name you make up in code. It can contain letters, digits and underscores, but can't start with a digit, and it can't be a [[keyword]]. Identifiers are case-sensitive: `total` and `Total` are different.

```python
print("total_2".isidentifier(), "2total".isidentifier())
```

```output
True False
```

See [[snake_case]] for how to style them.
