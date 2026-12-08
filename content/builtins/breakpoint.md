---
title: breakpoint()
summary: Pauses the program and opens the debugger right at that line.
signature: breakpoint(*args, **kws)
since: 3.7
related: [print(), help()]
status: draft
---
Put `breakpoint()` in your code and, when Python reaches it, the program pauses and drops you into `pdb`, the built-in debugger. From there you can look at variables, step through lines and continue. It's a big upgrade on sprinkling `print()` everywhere.

```python norun
def average(nums):
    total = sum(nums)
    breakpoint()          # program stops here
    return total / len(nums)

average([4, 8, 15])
```

At the `(Pdb)` prompt, type a variable name to see its value, or one of these commands:

| Command | What it does |
|---|---|
| `p expr` | print the value of an expression |
| `n` | run the next line |
| `s` | step into a function call |
| `c` | continue until the next breakpoint |
| `l` | list the code around where you are |
| `q` | quit the program |

> **Note:** this example is marked `norun` because it waits for you to type commands. Setting the environment variable `PYTHONBREAKPOINT=0` turns every `breakpoint()` off without editing the code.
