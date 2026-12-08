---
title: SystemExit
summary: Raised by sys.exit() to end the program; its argument becomes the exit code.
parent: BaseException
related: [KeyboardInterrupt, BaseException, finally]
status: draft
---
`sys.exit()` doesn't stop Python instantly: it raises `SystemExit`. That means `finally` blocks and `with` clean-ups still run on the way out.

```python
import sys
try:
    sys.exit(2)
except SystemExit as err:
    print("exit code would be", err.code)
```

```output
exit code would be 2
```

| `sys.exit(...)` | Exit code |
|---|---|
| `sys.exit()` or `sys.exit(0)` | 0 (success) |
| `sys.exit(1)` | 1 (failure) |
| `sys.exit("message")` | prints the message, exit code 1 |

## Clean-up still happens

```python
import sys
try:
    try:
        sys.exit()
    finally:
        print("finally still runs")
except SystemExit:
    pass
```

```output
finally still runs
```

`os._exit()` is the rare way to quit *without* any clean-up.
