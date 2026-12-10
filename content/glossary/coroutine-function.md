---
title: coroutine function
summary: A function defined with async def. Calling it gives a coroutine instead of running it.
aliases: [coroutine functions, coroutine object]
related: ["Async & await", awaitable]
status: draft
---
A **coroutine function** is defined with `async def`. Calling it doesn't run the body. It returns a **coroutine** object, which only runs when it's awaited or handed to an event loop.

```python
async def fetch():
    return 42

c = fetch()
print(type(c).__name__)
c.close()
```

```output
coroutine
```

Inside a coroutine, `await` pauses it so other coroutines can run. See [[Async & await]].
