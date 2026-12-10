---
title: script
summary: A Python file you run directly, like python report.py.
aliases: [scripts, __main__ block]
related: [module, "Modules & imports"]
status: draft
---
A **script** is a `.py` file meant to be run, rather than imported. When you run it, its `__name__` is `"__main__"`. Code under `if __name__ == "__main__":` only runs when the file is used as a script, not when another file imports it.

```python norun
def main():
    print("running")

if __name__ == "__main__":
    main()
```

See [[Modules & imports]].
