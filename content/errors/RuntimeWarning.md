---
title: RuntimeWarning
summary: Warns about questionable behaviour while code runs, like a coroutine that was never awaited.
parent: Warning
related: [async, Warning]
status: draft
---
The most common one for learners: calling an `async def` function without `await` creates a coroutine that never runs.

```python
import gc, warnings

async def fetch():
    return "data"

with warnings.catch_warnings(record=True) as caught:
    warnings.simplefilter("always")
    fetch()
    gc.collect()
print(caught[0].category.__name__, "-", caught[0].message)
```

```output
RuntimeWarning - coroutine 'fetch' was never awaited
```

The fix is to `await fetch()` inside another async function, or use `asyncio.run(fetch())`. NumPy also uses `RuntimeWarning` for things like dividing by zero.
