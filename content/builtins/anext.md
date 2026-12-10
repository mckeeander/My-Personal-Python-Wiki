---
title: anext()
summary: Gets the next item from an asynchronous iterator. It's the async version of next().
signature: anext(async_iterator, default)
since: 3.10
related: [aiter(), next(), iter()]
status: draft
---
`anext()` is the async version of [[next()]]. It returns something you have to `await`, and that gives you the next item. With a `default`, it returns the default when the iterator runs out instead of raising `StopAsyncIteration`.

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

Without a default, the third call would raise `StopAsyncIteration`, which is the async version of `StopIteration`.
