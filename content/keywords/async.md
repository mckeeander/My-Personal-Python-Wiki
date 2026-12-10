---
title: async
summary: Marks a function (or a for/with) as asynchronous, so it can pause and let other work run.
signature: async def name():
since: 3.5
related: [await, def, aiter(), anext()]
status: draft
---
`async def` creates a *coroutine function*. Calling it doesn't run the body. It returns a coroutine object, which an event loop (like `asyncio`) runs. Inside, [[await]] marks where it can pause while it waits, for example for a network reply. Other coroutines run in the meantime.

```python
import asyncio

async def make_tea():
    print("kettle on")
    await asyncio.sleep(0.1)
    print("tea ready")
    return "tea"

result = asyncio.run(make_tea())
print(result)
```

```output
kettle on
tea ready
tea
```

## Doing things at the same time

The benefit is that while one task waits, another runs:

```python
import asyncio

async def task(name, delay):
    await asyncio.sleep(delay)
    print(name, "done")

async def main():
    await asyncio.gather(task("slow", 0.2), task("fast", 0.1))

asyncio.run(main())
```

```output
fast done
slow done
```

The two waits overlap, so this takes about 0.2 seconds, not 0.3.

## `async for` and `async with`

`async for` loops over an asynchronous iterable, and `async with` uses an asynchronous context manager. Both can only appear inside an `async def`.

## Gotcha: forgetting to run it

```python
async def hello():
    return "hi"

print(type(hello()).__name__)
```

```output
coroutine
```

Calling it only made a coroutine object. Python also warns that it was never awaited.

> **Note:** async is an advanced topic. It makes more sense once functions, generators and `with` feel comfortable.
