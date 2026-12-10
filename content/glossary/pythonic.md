---
title: Pythonic
summary: Code written the way experienced Python programmers would write it: clear and using Python's features.
aliases: [unpythonic, idiomatic]
related: [Code style (PEP 8)]
status: draft
---
**Pythonic** code uses the language's own features instead of habits from other languages. It's usually shorter and easier to read.

```python
names = ["ana", "ben"]

# Not Pythonic
for i in range(len(names)):
    print(i, names[i])

# Pythonic
for i, name in enumerate(names):
    print(i, name)
```

```output
0 ana
1 ben
0 ana
1 ben
```

Other examples: `if not items:` for empty checks, comprehensions instead of `append` loops, and `with` for files. `import this` prints the Zen of Python, the ideas behind it.
