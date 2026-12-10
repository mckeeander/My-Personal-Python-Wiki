---
title: DeprecationWarning
summary: Warns that a feature is outdated and will be removed in a future version.
parent: Warning
related: [PendingDeprecationWarning, FutureWarning, Warning]
status: draft
---
"Deprecated" means "still works, but stop using it". By default, these warnings are **only shown** for code in your main script (`__main__`) and in tests. They're hidden for code inside libraries, so end users don't see them.

```python
import warnings
with warnings.catch_warnings(record=True) as caught:
    warnings.simplefilter("always")
    import datetime
    datetime.datetime.utcnow()
print(caught[0].category.__name__)
print(str(caught[0].message)[:60])
```

```output
DeprecationWarning
datetime.datetime.utcnow() is deprecated and scheduled for r
```

When you see one, look up the replacement now (here: `datetime.datetime.now(datetime.UTC)`). Your code will break when the feature is removed.
