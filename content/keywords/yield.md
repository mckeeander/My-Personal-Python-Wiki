---
title: yield
summary: Turns a function into a generator that gives out values one at a time, pausing in between.
signature: yield value
related: [return, def, next(), iter()]
status: draft
---
A function that contains `yield` is a *generator function*. Calling it doesn't run the body. It returns a generator. Each time the generator is asked for a value, the function runs until the next `yield`, gives out that value, and **pauses** there, keeping all its variables.

```python
def countdown(n):
    while n > 0:
        yield n
        n -= 1

for x in countdown(3):
    print(x)
```

```output
3
2
1
```

## Watching it pause

```python
def steps():
    print("step 1")
    yield "a"
    print("step 2")
    yield "b"

gen = steps()
print(next(gen))
print(next(gen))
```

```output
step 1
a
step 2
b
```

Nothing printed until the first `next()`, because generators are lazy.

## Why use generators?

They make values when asked, so they can describe huge or even endless sequences without storing them.

```python
def evens():
    n = 0
    while True:
        yield n
        n += 2

gen = evens()
print([next(gen) for _ in range(5)])
```

```output
[0, 2, 4, 6, 8]
```

## Generator expressions

For simple cases, `(expression for x in items)` makes a generator without a function.

```python
squares = (n * n for n in range(4))
print(sum(squares))
```

```output
14
```

`yield from other` gives out every item of another iterable. See [[from]].
