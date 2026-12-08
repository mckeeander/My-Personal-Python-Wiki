---
title: Modules & imports
summary: Splitting code into files and folders, importing them, and the if __name__ == "__main__" idiom.
order: 21
aliases: [imports, __main__]
related: [module, package, import, from, ModuleNotFoundError, Virtual environments]
status: draft
---
A **[[module]]** is just a `.py` file. A **[[package]]** is a folder of modules. `import` lets one file use code from another, so you can split a program into sensible pieces.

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

| Form | You then write |
|---|---|
| `import math` | `math.sqrt(16)`, clear where it came from |
| `from math import sqrt` | `sqrt(16)`, shorter |
| `import numpy as np` | `np.array(...)`, a conventional nickname |
| `from math import *` | avoid: you can't tell where names came from |

## Your own modules

Any file next to your script can be imported by its name, without `.py`:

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

Never name your own file after a module you use (`random.py`, `math.py`): your file will be imported instead, and things break mysteriously.

## `if __name__ == "__main__"`

When a file is **run** directly, its `__name__` is `"__main__"`. When it's **imported**, `__name__` is its module name. This idiom lets a file be both a script and an importable module:

```python norun
def main():
    print("running as a script")

if __name__ == "__main__":
    main()
```

Importing the file gives access to `main` without running it.

## Where does Python look?

`import x` searches the script's own folder, then the standard library, then installed packages (`site-packages`). The list is `sys.path`. A [[ModuleNotFoundError]] usually means the package isn't installed in the Python you're running; see [[Virtual environments]].

## Modules run once

The first `import` runs the file and caches the module in `sys.modules`. Importing again elsewhere just reuses it, so top-level code in a module runs only once.
