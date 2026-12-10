---
title: aiter()
summary: Gets an asynchronous iterator from an async iterable. It's the async version of iter().
signature: aiter(async_iterable)
since: 3.10
related: [anext(), iter(), next()]
status: draft
---
`aiter()` is to `async for` what [[iter()]] is to `for`. You give it an asynchronous iterable (such as an async generator) and get back an async iterator you can pull items from with [[anext()]].

You'll rarely call it yourself, because `async for` calls it for you. It's useful when you want to take a few items by hand and then loop over the rest.

```python
import asyncio

async def countdown(n):
    while n > 0:
        yield n
        n -= 1

async def main():
    it = aiter(countdown(3))
    print(await anext(it))
    async for n in it:
        print("rest:", n)

asyncio.run(main())
```

```output
3
rest: 2
rest: 1
```

> **Note:** async code only runs inside an event loop. `asyncio.run()` starts one. This is an advanced topic. Come back to it once generators and functions feel comfortable.
