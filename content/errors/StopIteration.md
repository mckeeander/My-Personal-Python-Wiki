---
title: StopIteration
summary: Raised by next() when an iterator has no more items. for loops use it to know when to stop.
parent: Exception
related: [next(), iterator, generator, StopAsyncIteration]
status: draft
---
Every iterator signals that it's finished by raising `StopIteration`. A `for` loop catches it for you, so you rarely see it unless you call [[next()]] by hand.

```python
it = iter(["only"])
print(next(it))
print(next(it, "default instead"))
next(it)
```

```output
only
default instead
Traceback (most recent call last):
  File "<string>", line 4, in <module>
StopIteration
```

Giving `next()` a default avoids the exception.

## Inside generators

A generator's `return value` raises `StopIteration` with that value. But when a `StopIteration` *escapes* from inside a generator's body (for example, from a `next()` call), Python turns it into a `RuntimeError`. This stops the bug from hiding as a quiet early stop. The full traceback shows the original `StopIteration` first, then "The above exception was the direct cause of the following exception", then the `RuntimeError` (shortened below).

```python
def first_two(items):
    it = iter(items)
    yield next(it)
    yield next(it)

print(list(first_two([1, 2, 3])))
print(list(first_two([1])))
```

```output
[1, 2]
Traceback (most recent call last):
  File "<string>", line 7, in <module>
RuntimeError: generator raised StopIteration
```
