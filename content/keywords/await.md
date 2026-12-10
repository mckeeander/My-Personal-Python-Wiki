---
title: await
summary: Pauses a coroutine until another awaitable finishes, and gives back its result.
signature: await expression
since: 3.5
related: [async, anext()]
status: draft
---
`await` only works inside an `async def` function. It means "wait here until this finishes, and let other tasks run in the meantime". The expression after it must be *awaitable*: a coroutine, a task or a future.

```python
import asyncio

async def fetch_number():
    await asyncio.sleep(0.05)
    return 42

async def main():
    n = await fetch_number()
    print("got", n)

asyncio.run(main())
```

```output
got 42
```

## Gotcha: only inside `async` functions

```python
import asyncio
await asyncio.sleep(1)
```

```output
  File "<string>", line 2
SyntaxError: 'await' outside function
```

(The interactive `python -m asyncio` shell is an exception: it allows top-level `await`.)

## Gotcha: `await` runs things one after another

Awaiting one coroutine and then another runs them one after the other. To run them at the same time, use `asyncio.gather()` or tasks. See [[async]].
