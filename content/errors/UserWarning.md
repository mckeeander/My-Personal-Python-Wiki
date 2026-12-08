---
title: UserWarning
summary: The default warning category, used by warnings.warn() when you don't pick one.
parent: Warning
related: [Warning, DeprecationWarning]
status: draft
---
Libraries and your own code use `UserWarning` for general "heads up" messages.

```python
import warnings
with warnings.catch_warnings(record=True) as caught:
    warnings.simplefilter("always")
    warnings.warn("no data file found, using defaults")
w = caught[0]
print(w.category.__name__, "-", w.message)
```

```output
UserWarning - no data file found, using defaults
```

Run normally, it prints to stderr like this, and the program continues:

```text
script.py:2: UserWarning: no data file found, using defaults
```
