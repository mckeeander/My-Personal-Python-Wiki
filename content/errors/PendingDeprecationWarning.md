---
title: PendingDeprecationWarning
summary: Warns that a feature will be deprecated later. Hidden by default.
parent: Warning
related: [DeprecationWarning, Warning]
status: draft
---
It's an earlier, softer step than [[DeprecationWarning]]: "this will be deprecated eventually". It's ignored by default, so you only see it with `-W default` or in test runners.

```python
import warnings
with warnings.catch_warnings(record=True) as caught:
    warnings.warn("will be deprecated in v3", PendingDeprecationWarning)
print(len(caught))
```

```output
0
```

Nothing was recorded, because the default filters ignore this category.
