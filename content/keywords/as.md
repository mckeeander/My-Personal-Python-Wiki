---
title: as
summary: Gives something a name, in imports, with blocks, except clauses and match patterns.
related: [import, with, except, match]
status: draft
---
`as` doesn't do anything by itself. It gives something a name in four places:

## 1. Renaming an import

```python
import statistics as stats
from math import sqrt as root
print(stats.mean([1, 2, 3]), root(9))
```

```output
2 3.0
```

Common conventions are `import numpy as np` and `import pandas as pd`.

## 2. Naming what a `with` block opens

```python
with open("demo.txt", "w", encoding="utf-8") as f:
    f.write("hi")
print(f.closed)
```

```output
True
```

## 3. Catching the exception object

```python
try:
    int("abc")
except ValueError as err:
    print("problem:", err)
```

```output
problem: invalid literal for int() with base 10: 'abc'
```

The `err` name is deleted when the `except` block ends.

## 4. Capturing part of a `match` pattern

```python
point = (0, 5)
match point:
    case (0, y) as p:
        print("on the y-axis at", y, "-", p)
```

```output
on the y-axis at 5 - (0, 5)
```
