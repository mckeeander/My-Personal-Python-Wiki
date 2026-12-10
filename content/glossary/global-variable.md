---
title: global variable
summary: A variable assigned at the top level of a module, visible everywhere in that module.
aliases: [global variables]
related: [Scope, global, local variable]
status: draft
---
A **global variable** is assigned outside any function, so every function in the module can read it. To *assign* to it from inside a function, you need the [[global]] keyword.

```python
count = 0

def bump():
    global count
    count += 1

bump()
bump()
print(count)
```

```output
2
```

Functions that change globals are hard to test and follow. Passing values in and returning results is usually better. See [[Scope]].
