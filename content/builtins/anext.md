---
title: anext()
summary: Gets the next item from an asynchronous iterator; the async version of next().
signature: anext(async_iterator, default)
since: 3.10
related: [aiter(), next(), iter()]
status: draft
---
`anext()` is the async twin of [[next()]]. It returns something you have to `await`, and that gives you the next item. With a `default`, it returns the default instead of raising `StopAsyncIteration` when the iterator runs out.

```python
import asyncio

async def letters():
    yield "a"
    yield "b"

async def main():
    it = letters()
    print(await anext(it))
    print(await anext(it))
    print(await anext(it, "done"))

asyncio.run(main())
```

```output
a
b
done
```

Without a default, the third call would raise `StopAsyncIteration`, the async version of `StopIteration`.
