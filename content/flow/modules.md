---
title: Modules & imports
summary: Split code into files and folders, import them, and use the if __name__ == "__main__" idiom.
order: 21
aliases: [imports, __main__]
related: [module, package, import, from, ModuleNotFoundError, Virtual environments]
status: draft
---
A **[[module]]** is a `.py` file. A **[[package]]** is a folder of modules. `import` lets one file use code from another, so you can split a program into sensible pieces.

```python
import math
from random import choice, seed
import statistics as stats

print(math.sqrt(16))
seed(1)
print(choice(["a", "b", "c"]))
print(stats.mean([1, 2, 3, 4]))
```

```output
4.0
a
2.5
```

| Form | Then you write |
|---|---|
| `import math` | `math.sqrt(16)`, which shows where it came from |
| `from math import sqrt` | `sqrt(16)`, which is shorter |
| `import numpy as np` | `np.array(...)`, a common nickname |
| `from math import *` | don't: you can't tell where names came from |

## Your own modules

You can import any file in the same folder as your script by its name, without `.py`:

```python norun
# helpers.py
GREETING = "hi"

def shout(s):
    return s.upper() + "!"
```

```python norun
# main.py, in the same folder
import helpers
print(helpers.shout(helpers.GREETING))   # HI!
```

Don't name your own file after a module you use (`random.py`, `math.py`). Python imports your file instead, and things break in confusing ways.

## `if __name__ == "__main__"`

When a file is **run** directly, its `__name__` is `"__main__"`. When it's **imported**, `__name__` is its module name. This idiom lets a file work as a script and as a module you can import:

```python norun
def main():
    print("running as a script")

if __name__ == "__main__":
    main()
```

Importing the file gives you `main` without running it.

## Where does Python look?

`import x` looks in the script's own folder, then the standard library, then installed packages (`site-packages`). The list is `sys.path`. A [[ModuleNotFoundError]] usually means the package isn't installed in the Python you're running. See [[Virtual environments]].

## Modules run once

The first `import` runs the file and stores the module in `sys.modules`. Importing it again anywhere else reuses that copy, so a module's top-level code runs only once.
