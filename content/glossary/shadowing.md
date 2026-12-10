---
title: shadowing
summary: When a name hides another with the same name, like a variable called list hiding the built-in.
aliases: [shadow, shadows, shadowed]
related: [Scope, built-in]
status: draft
---
A name **shadows** another when it's defined in a closer [[scope]] and hides the outer one. A common mistake is reusing a built-in's name:

```python
list = [1, 2, 3]
try:
    list("abc")
except TypeError as err:
    print(err)
```

```output
'list' object is not callable
```

`list` now means your variable, so the built-in is hidden for the rest of the module. Pick a different name, like `numbers`. See [[built-in]].
