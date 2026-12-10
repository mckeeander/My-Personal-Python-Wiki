---
title: namespace
summary: A mapping from names to objects. Each module, function call and class has its own.
aliases: [namespaces]
related: [scope, module, globals(), locals()]
status: draft
---
A **namespace** is where names are stored. Python keeps separate namespaces for built-ins, each module, each function call and each class. So the same name can mean different things in different places without clashing.

```python
import math
import cmath
print(math.sqrt(4), cmath.sqrt(-4))
```

```output
2.0 2j
```

Both modules define `sqrt`. Their namespaces keep them apart, and the dot says which one you mean. Most namespaces really are dicts: [[globals()]], [[locals()]] and [[vars()]] show them.
