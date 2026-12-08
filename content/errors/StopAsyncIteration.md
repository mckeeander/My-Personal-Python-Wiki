---
title: StopAsyncIteration
summary: The async version of StopIteration, raised by anext() when an async iterator is finished.
since: 3.5
parent: Exception
related: [StopIteration, anext(), async]
status: draft
---
`async for` loops stop when the async iterator raises `StopAsyncIteration`; [[anext()]] raises it when you call it on a finished iterator without a default.

```python
import asyncio

async def one():
    yield 1

async def main():
    it = one()
    print(await anext(it))
    try:
        await anext(it)
    except StopAsyncIteration:
        print("finished")

asyncio.run(main())
```

```output
1
finished
```
