---
title: BaseException
summary: The root of every exception class. Catch Exception instead, almost always.
signature: BaseException(*args)
related: [Exception, KeyboardInterrupt, SystemExit, raise]
status: draft
---
Every exception in Python inherits from `BaseException`. Directly below it sit [[Exception]] (ordinary errors) and a few special signals that are **not** errors: [[KeyboardInterrupt]], [[SystemExit]] and [[GeneratorExit]].

```python
err = ValueError("bad value", 42)
print(err.args)
print(isinstance(err, BaseException))
print(ValueError.__mro__)
```

```output
('bad value', 42)
True
(<class 'ValueError'>, <class 'Exception'>, <class 'BaseException'>, <class 'object'>)
```

Every exception keeps its constructor arguments in `.args`.

## Notes and tracebacks

Since 3.11 you can attach extra notes to an exception; they're printed under its message.

```python
try:
    try:
        int("x")
    except ValueError as err:
        err.add_note("while reading settings.txt line 3")
        raise
except ValueError as err:
    print(err.__notes__)
```

```output
['while reading settings.txt line 3']
```

## Why not catch `BaseException`?

`except BaseException:` (or a bare `except:`) also swallows Ctrl+C and `sys.exit()`, so the program can't be stopped. Catch `Exception` unless you really mean "absolutely everything", and even then re-raise.
