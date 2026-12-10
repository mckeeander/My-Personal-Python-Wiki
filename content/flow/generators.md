---
title: Generators
summary: A function that yields values one at a time, pausing in between. The easy way to make an iterator.
order: 12
aliases: [generator function, generator expression]
related: [generator, yield, Iterators, lazy, Comprehensions]
status: draft
---
A function that contains [[yield]] is a *generator function*. Calling it doesn't run the body. It returns a generator, which is a kind of [[iterator]]. Each `next()` runs the body up to the next `yield`, hands out that value, and **pauses** there.

```python
def countdown(n):
    print("starting")
    while n > 0:
        yield n
        n -= 1
    print("finished")

gen = countdown(2)
print("created")
for value in gen:
    print(value)
```

```output
created
starting
2
1
finished
```

"starting" only prints when the loop asks for the first value.

## Why use them

- **Memory**: a generator makes one item at a time, so one that reads a million lines uses as little memory as one that reads ten.
- **Pipelines**: you can chain steps together, and the data moves through them one item at a time.

```python
def read_numbers(lines):
    for line in lines:
        yield int(line)

def only_big(numbers):
    for n in numbers:
        if n > 10:
            yield n

lines = ["4", "15", "8", "23"]
print(list(only_big(read_numbers(lines))))
```

```output
[15, 23]
```

## Generator expressions

A generator expression looks like a list comprehension with parentheses. It makes items only when asked:

```python
import sys
squares_list = [n * n for n in range(10_000)]
squares_gen = (n * n for n in range(10_000))
print(sys.getsizeof(squares_gen) < sys.getsizeof(squares_list))
print(sum(n * n for n in range(4)))
```

```output
True
14
```

When a generator expression is the only argument to a function, you can leave out its own parentheses, as in `sum(...)`.

## `yield from`

`yield from` hands out every item of another iterable:

```python
def flatten(nested):
    for item in nested:
        if isinstance(item, list):
            yield from flatten(item)
        else:
            yield item

print(list(flatten([1, [2, [3, 4]], 5])))
```

```output
[1, 2, 3, 4, 5]
```

## Endless generators

Since generators only make items when asked, they can go on forever. Take only what you need:

```python
def naturals():
    n = 1
    while True:
        yield n
        n += 1

gen = naturals()
print([next(gen) for _ in range(5)])
```

```output
[1, 2, 3, 4, 5]
```
