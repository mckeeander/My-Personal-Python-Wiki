---
title: import
summary: Loads a module so you can use the functions, classes and values it defines.
signature: import module
related: [from, as, __import__()]
status: draft
---
A module is a file of Python code. `import` runs it (once) and gives you a name to use everything inside it.

```python
import math
import random

print(math.floor(3.7))
random.seed(1)
print(random.randint(1, 6) in range(1, 7))
```

```output
3
True
```

## Ways to import

```python
import statistics
import datetime as dt
from collections import Counter

print(statistics.median([3, 1, 2]))
print(dt.date(2026, 12, 8).year)
print(Counter("hello")["l"])
```

```output
2
2026
2
```

## Where modules come from

1. The **standard library**: about 200 modules that ship with Python (`math`, `json`, `pathlib`...).
2. **Third-party packages** installed with `pip` (`pandas`, `requests`...).
3. **Your own files**: `helpers.py` next to your script can be imported as `import helpers`.

## Modules run once

Importing the same module again reuses it. Its top-level code doesn't run a second time.

## Gotcha: naming your file after a module

If you save your script as `random.py`, `import random` imports *your file* instead of the standard library, and things break in confusing ways. Don't name your files after modules you use.

```python
import missing_module_xyz
```

```output
Traceback (most recent call last):
  File "<string>", line 1, in <module>
ModuleNotFoundError: No module named 'missing_module_xyz'
```
