---
title: ResourceWarning
summary: Warns that a file, socket or similar resource was never closed. Hidden by default.
parent: Warning
related: [with, open(), Warning]
status: draft
---
When a file object is garbage-collected while it's still open, Python closes it for you. It also gives a `ResourceWarning`, because you shouldn't rely on that. The warning is hidden by default. Turn it on with `python -W default` or `-X dev`.

```python
import gc, warnings
with warnings.catch_warnings(record=True) as caught:
    warnings.simplefilter("always")
    f = open("log.txt", "w")
    del f
    gc.collect()
print(caught[0].category.__name__)
```

```output
ResourceWarning
```

The fix is a [[with]] block, which closes the file even if an error happens:

```python
with open("log.txt", "w") as f:
    f.write("done")
print(f.closed)
```

```output
True
```
