---
title: KeyboardInterrupt
summary: Raised when you press Ctrl+C. Inherits from BaseException so except Exception won't trap it.
parent: BaseException
related: [SystemExit, BaseException, try]
status: draft
---
Pressing Ctrl+C sends an interrupt. Python turns it into a `KeyboardInterrupt` exception wherever the program is at that moment. Normally it ends the program with a traceback.

```python
try:
    raise KeyboardInterrupt
except KeyboardInterrupt:
    print("stopped by user, saving progress...")
```

```output
stopped by user, saving progress...
```

(Here it's raised by hand, because nobody can press Ctrl+C during the check.)

## Catching it on purpose

Long-running scripts often catch it to exit cleanly:

```python norun
try:
    while True:
        do_work()
except KeyboardInterrupt:
    print("bye")
```

## Gotcha: bare `except` traps Ctrl+C

`except:` with no type catches `KeyboardInterrupt` too, so the loop can't be stopped. Use `except Exception:`.
