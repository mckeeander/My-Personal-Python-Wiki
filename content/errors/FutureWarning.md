---
title: FutureWarning
summary: Warns end users that some behaviour will change in a future version.
parent: Warning
related: [DeprecationWarning, Warning]
status: draft
---
Unlike [[DeprecationWarning]], `FutureWarning` is **always shown**, because it's meant for the people *using* a program or library, not only its developers. You'll often see it from libraries like pandas when a default is about to change.

```python
import re, warnings
with warnings.catch_warnings(record=True) as caught:
    warnings.simplefilter("always")
    re.compile("[[a]")
print(caught[0].category.__name__, "-", caught[0].message)
```

```output
FutureWarning - Possible nested set at position 1
```

Here, `re` warns that `[[` may mean something different in future regex syntax. To be safe, escape it (`"\[[a]"`).
