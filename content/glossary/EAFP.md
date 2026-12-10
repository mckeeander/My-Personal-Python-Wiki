---
title: EAFP
summary: "Easier to Ask Forgiveness than Permission": try the operation and handle the error if it fails.
aliases: [LBYL]
related: [try, except, duck typing, hasattr()]
status: draft
---
**EAFP** is a Python coding style: try the thing, and catch the exception if it goes wrong. The opposite style, **LBYL** ("Look Before You Leap"), checks first.

```python
config = {"theme": "green"}

# LBYL
if "font" in config:
    font = config["font"]
else:
    font = "mono"

# EAFP
try:
    font = config["font"]
except KeyError:
    font = "mono"

print(font)
```

```output
mono
```

Both work. EAFP is common in Python because it avoids checking twice. It's also safer when something can change between the check and the use (like a file being deleted). For simple dict lookups, `config.get("font", "mono")` is better than both.
