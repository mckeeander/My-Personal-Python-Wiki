---
title: async generator
summary: A generator written with async def, looped over with async for.
aliases: [asynchronous generator, async generators]
related: [Generators, "Async & await"]
status: draft
---
An **async generator** is an `async def` function that contains `yield`. It can `await` between the values it gives out, and you loop over it with `async for`.

```python
import asyncio

async def countdown(n):
    while n > 0:
        await asyncio.sleep(0)
        yield n
        n -= 1

async def main():
    async for i in countdown(3):
        print(i)

asyncio.run(main())
```

```output
3
2
1
```

See [[Generators]] and [[Async & await]].
