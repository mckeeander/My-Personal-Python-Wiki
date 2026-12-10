---
title: Iterators
summary: How for loops work: iterables, iter(), next() and StopIteration.
order: 11
aliases: [iteration protocol, iterable]
related: [iterator, iterable, iter(), next(), StopIteration, Generators]
status: draft
---
Two words that sound alike:

- An **[[iterable]]** is anything you can loop over: lists, strings, dicts, files, ranges. It can give you an iterator.
- An **[[iterator]]** is the object that hands out the items one at a time and remembers where it is.

Under the hood, a `for` loop does this:

```python
colours = ["red", "green"]
it = iter(colours)
print(next(it))
print(next(it))
try:
    next(it)
except StopIteration:
    print("no more")
```

```output
red
green
no more
```

`for colour in colours:` calls [[iter()]] once, then calls [[next()]] until [[StopIteration]]. The loop hides all of this from you.

## Iterators get used up

You can loop over a list many times, because each loop gets a new iterator. An iterator only goes forward, once:

```python
nums = map(str, [1, 2, 3])
print(list(nums))
print(list(nums))
```

```output
['1', '2', '3']
[]
```

`map`, `filter`, `zip`, `enumerate`, `reversed`, files and generators all return iterators. If you need the items twice, turn them into a list first.

## Laziness

Iterators make each item **when it's asked for**. So they can stand for huge or even endless sequences without using up memory:

```python
import itertools
evens = itertools.count(0, 2)
print(next(evens), next(evens), next(evens))
print(list(itertools.islice(evens, 3)))
```

```output
0 2 4
[6, 8, 10]
```

## Making your own

A class becomes an iterator when it defines `__iter__` (return itself) and `__next__` (return the next item, or raise `StopIteration`):

```python
class Countdown:
    def __init__(self, start):
        self.n = start
    def __iter__(self):
        return self
    def __next__(self):
        if self.n <= 0:
            raise StopIteration
        self.n -= 1
        return self.n + 1

print(list(Countdown(3)))
```

```output
[3, 2, 1]
```

That's a lot of code. A [[Generators|generator]] does the same in four lines, so you'll rarely write `__next__` yourself.
