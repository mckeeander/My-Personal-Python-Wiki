---
title: Higher-order functions
summary: Functions that take or return other functions: map, filter, sorted with key, lambda and functools.
order: 24
aliases: [lambda functions, functional programming, map filter reduce]
related: [lambda, map(), filter(), sorted(), Decorators, Closures]
status: draft
---
In Python, functions are values. A **higher-order function** takes a function as an argument, or returns one. You've already used some: `sorted(key=...)`, `map`, `filter`.

```python
def apply_twice(func, value):
    return func(func(value))

def add_three(x):
    return x + 3

print(apply_twice(add_three, 10))
print(apply_twice(str.upper, "hi"))
```

```output
16
HI
```

Note `add_three` without `()`: you pass the function itself, not the result of calling it.

## `lambda`: tiny unnamed functions

[[lambda]] writes a one-expression function inline. It's handy when you need a small function only once:

```python
words = ["banana", "Kiwi", "apple"]
print(sorted(words))
print(sorted(words, key=str.lower))
print(sorted(words, key=lambda w: len(w)))
print(max(words, key=len))
```

```output
['Kiwi', 'apple', 'banana']
['apple', 'banana', 'Kiwi']
['Kiwi', 'apple', 'banana']
banana
```

`key=str.lower` and `key=len` pass existing functions; the lambda builds one on the spot (and here does the same as `len`). If a lambda gets complicated, use `def` and give it a name.

## `map()` and `filter()`

```python
nums = [1, 2, 3, 4, 5]
print(list(map(lambda n: n * 10, nums)))
print(list(filter(lambda n: n % 2, nums)))
print([n * 10 for n in nums if n % 2])
```

```output
[10, 20, 30, 40, 50]
[1, 3, 5]
[10, 30, 50]
```

Both return lazy iterators, so wrap them in `list()` to see the results. A comprehension (last line) usually reads better than `map`+`filter`+`lambda`.

## functools helpers

```python
from functools import reduce, partial
import operator

print(reduce(operator.mul, [1, 2, 3, 4]))

def power(base, exponent):
    return base ** exponent

square = partial(power, exponent=2)
print(square(7))
```

```output
24
49
```

- **`reduce`** combines items pairwise into one result. A loop is often clearer; use `sum`, `max`, `math.prod` where they fit.
- **`partial`** pre-fills some arguments, making a new function.
- The **`operator`** module has functions for every operator (`operator.add`, `operator.itemgetter`), which saves writing lambdas.

## Returning functions

A function can build and return another function; that's how [[Closures]] and [[Decorators]] work.
