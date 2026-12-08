---
title: iterator
summary: An object that hands out items one at a time with next(), and remembers where it is.
aliases: [iterators]
related: [iterable, zip(), lazy]
status: draft
---
An **iterator** produces the items of an iterable one at a time. Each call to `next()` gives the next item. When there are none left, it raises `StopIteration`, which is how a `for` loop knows to stop.

```python
it = iter([1, 2])
print(next(it))
print(next(it))
print(next(it))
```

```output
1
2
Traceback (most recent call last):
  File "<string>", line 4, in <module>
StopIteration
```

Iterators are used up: once you've gone through one, it stays empty. That's why looping over the same [[zip()]] result twice gives nothing the second time. A list is iterable but not an iterator, so you can loop over it as often as you like.
