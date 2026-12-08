---
title: itertools
summary: Building blocks for looping: chain, slice, group, pair up and combine iterables without writing the loops yourself.
signature: import itertools
related: [Iterators, Generators, zip(), enumerate(), functools, collections]
order: 02
status: draft
---
`itertools` is a box of small tools that each take iterables and give back an [[iterator]]. They're **lazy**: nothing is worked out until you loop over the result. That's why the examples wrap them in `list()`, just to see what's inside.

Why bother? The loops these replace are easy to get subtly wrong (off-by-one, forgetting the last group), and the tools work on any iterable, even endless ones.

## Endless iterators

### itertools.count()

Counts up forever from a start, by a step. Always pair it with something that stops, like `break`, [[zip()]] or `islice()`.

```python
from itertools import count

for n in count(10, 5):
    if n > 25:
        break
    print(n)
```

```output
10
15
20
25
```

### itertools.cycle()

Repeats the items of an iterable over and over.

```python
from itertools import cycle

colours = cycle(["red", "green"])
print([next(colours) for _ in range(5)])
```

```output
['red', 'green', 'red', 'green', 'red']
```

### itertools.repeat()

Gives the same value again and again: forever, or a set number of times.

```python
from itertools import repeat

print(list(repeat("hi", 3)))
```

```output
['hi', 'hi', 'hi']
```

## Joining and cutting

### itertools.chain()

Walks through several iterables one after another, as if they were one.

```python
from itertools import chain

print(list(chain([1, 2], (3,), "ab")))
```

```output
[1, 2, 3, 'a', 'b']
```

### itertools.islice()

Slicing for iterators. `[2:10:3]` doesn't work on an iterator, but `islice(it, 2, 10, 3)` does.

```python
from itertools import count, islice

print(list(islice(count(), 2, 10, 3)))
```

```output
[2, 5, 8]
```

### itertools.pairwise()

Gives each item with the next one: `(a, b), (b, c), ...`. Handy for differences between neighbours. New in Python 3.10.

```python
from itertools import pairwise

temps = [12, 15, 11, 18]
print([b - a for a, b in pairwise(temps)])
```

```output
[3, -4, 7]
```

### itertools.batched()

Splits an iterable into tuples of `n`. The last one may be shorter. New in Python 3.12.

```python
from itertools import batched

print(list(batched("abcdefg", 3)))
```

```output
[('a', 'b', 'c'), ('d', 'e', 'f'), ('g',)]
```

### itertools.zip_longest()

Like [[zip()]], but keeps going until the **longest** iterable runs out, filling the gaps.

```python
from itertools import zip_longest

print(list(zip_longest("abc", [1], fillvalue=0)))
```

```output
[('a', 1), ('b', 0), ('c', 0)]
```

## Running totals and groups

### itertools.accumulate()

Running totals. Pass a function to use something other than `+`.

```python
from itertools import accumulate

print(list(accumulate([1, 2, 3, 4])))
print(list(accumulate([3, 1, 4, 1, 5], max)))   # the highest so far
```

```output
[1, 3, 6, 10]
[3, 3, 4, 4, 5]
```

### itertools.groupby()

Groups **neighbouring** items that share a key. It gives `(key, group)` pairs, where each group is itself an iterator.

```python
from itertools import groupby

words = ["apple", "avocado", "banana", "blueberry", "cherry"]
for letter, group in groupby(words, key=lambda w: w[0]):
    print(letter, list(group))
```

```output
a ['apple', 'avocado']
b ['banana', 'blueberry']
c ['cherry']
```

> **Gotcha:** only items that are next to each other are grouped. If the same key appears again later it starts a new group, so sort by the key first.

```python
from itertools import groupby

print([key for key, _ in groupby("aabaa")])
print([key for key, _ in groupby(sorted("aabaa"))])
```

```output
['a', 'b', 'a']
['a', 'b']
```

## Combinations

### itertools.product()

Every pairing of one item from each iterable: the same as nested `for` loops.

```python
from itertools import product

print(list(product("ab", [1, 2])))
```

```output
[('a', 1), ('a', 2), ('b', 1), ('b', 2)]
```

### itertools.permutations()

Every ordering of `r` items. Order matters, so `('a', 'b')` and `('b', 'a')` both appear.

```python
from itertools import permutations

print(list(permutations("abc", 2)))
```

```output
[('a', 'b'), ('a', 'c'), ('b', 'a'), ('b', 'c'), ('c', 'a'), ('c', 'b')]
```

### itertools.combinations()

Every choice of `r` items where order doesn't matter, so each pair appears once.

```python
from itertools import combinations

print(list(combinations("abcd", 2)))
```

```output
[('a', 'b'), ('a', 'c'), ('a', 'd'), ('b', 'c'), ('b', 'd'), ('c', 'd')]
```

## They're used up after one pass

Like every iterator, an `itertools` result can only be looped over once.

```python
from itertools import chain

both = chain([1, 2], [3])
print(list(both))
print(list(both))
```

```output
[1, 2, 3]
[]
```
