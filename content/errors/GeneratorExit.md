---
title: GeneratorExit
summary: Raised inside a generator when it's closed, so it can clean up. Not an error.
parent: BaseException
related: [yield, generator, StopIteration]
status: draft
---
When a generator is closed (by `.close()`, or when it's garbage collected before finishing), Python raises `GeneratorExit` at the paused `yield`. A `try`/`finally` in the generator gets the chance to clean up.

```python
def reader():
    try:
        yield "line 1"
        yield "line 2"
    finally:
        print("closing file")

gen = reader()
print(next(gen))
gen.close()
```

```output
line 1
closing file
```

It inherits from `BaseException` rather than `Exception` so that `except Exception` inside a generator doesn't accidentally swallow it.

## Gotcha: don't `yield` after it

A generator that catches `GeneratorExit` and then yields again gets `RuntimeError: generator ignored GeneratorExit`. Clean up and return.
