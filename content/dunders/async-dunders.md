---
title: Async dunders
summary: __await__, __aiter__, __anext__, __aenter__ and __aexit__: the async versions of the iterator and context protocols.
order: 10
aliases: [__aenter__, __aexit__, __aiter__, __anext__, __await__]
related: [Async & await, async, StopAsyncIteration, Container dunders, Callables & context managers]
status: draft
---
Async code has its own versions of the iterator and context manager protocols, used by `async for` and `async with`. Read [[Async & await]] first.

### object.__aiter__()

Called by `async for` (and [[aiter()]]). Returns an async iterator, often `self`.

### object.__anext__()

Must be an `async def` that returns the next item, or raises [[StopAsyncIteration]] when finished:

```python
import asyncio

class Ticker:
    def __init__(self, count):
        self.count = count
    def __aiter__(self):
        return self
    async def __anext__(self):
        if self.count == 0:
            raise StopAsyncIteration
        await asyncio.sleep(0.01)
        self.count -= 1
        return self.count

async def main():
    async for n in Ticker(3):
        print("tick", n)

asyncio.run(main())
```

```output
tick 2
tick 1
tick 0
```

An async generator (`async def` with `yield`) is the shortcut, like with normal generators.

### object.__aenter__()

The async `__enter__`, awaited at the start of `async with`. Use it when the setup itself involves waiting, like opening a network connection.

### object.__aexit__()

The async `__exit__`, awaited when the block ends:

```python
import asyncio

class Connection:
    async def __aenter__(self):
        await asyncio.sleep(0.01)
        print("connected")
        return self
    async def __aexit__(self, exc_type, exc, tb):
        await asyncio.sleep(0.01)
        print("disconnected")

async def main():
    async with Connection():
        print("sending data")

asyncio.run(main())
```

```output
connected
sending data
disconnected
```

`contextlib.asynccontextmanager` writes these from an async generator, the same way `@contextmanager` does.

### object.__await__()

Makes an object usable after `await`. It must return an iterator. You'll almost never write it, because `async def` functions, tasks and futures already have it.

```python
import asyncio

async def job():
    return 1

coro = job()
print(hasattr(coro, "__await__"), hasattr(asyncio.Future, "__await__"))
coro.close()
```

```output
True True
```

(`coro.close()` cleans up the coroutine we never awaited, so there's no [[RuntimeWarning]].)
