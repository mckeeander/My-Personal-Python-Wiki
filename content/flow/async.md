---
title: Async & await
summary: Run many waiting tasks at once with async def, await and asyncio.
order: 26
aliases: [asyncio, coroutines, async await, concurrency]
related: [async, await, TimeoutError, RuntimeWarning, Generators]
status: draft
---
Most slow programs are slow because they're **waiting**: for a website, a file or a database. Async code lets one program start many waits at once, instead of finishing each one before it starts the next.

```python
import asyncio, time

async def download(name, seconds):
    await asyncio.sleep(seconds)
    return f"{name} done"

async def main():
    start = time.perf_counter()
    results = await asyncio.gather(
        download("a", 0.2),
        download("b", 0.2),
        download("c", 0.2),
    )
    took = time.perf_counter() - start
    print(results)
    print("about 0.2s, not 0.6s" if took < 0.4 else "slow")

asyncio.run(main())
```

```output
['a done', 'b done', 'c done']
about 0.2s, not 0.6s
```

(`asyncio.sleep` stands in for real waiting, like a network request.)

## The three pieces

- **`async def`** defines a *coroutine function*. Calling it doesn't run it. It makes a coroutine object.
- **`await`** runs a coroutine and pauses *this* function until it's done. Other tasks run in the meantime. You can only use it inside `async def`.
- **`asyncio.run(main())`** starts the event loop, which schedules everything. Call it once, at the top level of your program.

## The classic mistake

If you forget `await`, the code doesn't run at all. You get a coroutine object and a [[RuntimeWarning]]:

```python
import asyncio

async def greet():
    return "hello"

async def main():
    print(type(greet()).__name__)
    print(await greet())

asyncio.run(main())
```

```output
coroutine
hello
```

## Tasks and timeouts

`asyncio.create_task` starts a coroutine running in the background. `asyncio.timeout` gives up after a time limit:

```python
import asyncio

async def slow():
    await asyncio.sleep(5)

async def main():
    task = asyncio.create_task(asyncio.sleep(0.01, result="background ok"))
    try:
        async with asyncio.timeout(0.05):
            await slow()
    except TimeoutError:
        print("slow() timed out")
    print(await task)

asyncio.run(main())
```

```output
slow() timed out
background ok
```

## When to use it

Async helps when there's **a lot of waiting** (web scrapers, chat bots, servers). It doesn't speed up heavy calculations: a loop that keeps the CPU busy blocks every other task. `time.sleep()` or a normal `requests.get()` inside async code also blocks everything. Use the async versions instead (`asyncio.sleep`, `httpx`, `aiohttp`).
