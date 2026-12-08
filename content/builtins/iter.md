---
title: iter()
summary: Gets an iterator from an iterable, so you can pull items one at a time with next().
signature: iter(object, sentinel)
related: [next(), for, aiter(), reversed()]
status: draft
---
`iter()` turns an iterable (something you *can* loop over) into an iterator (the thing that actually hands out items and remembers its place). Every `for` loop calls `iter()` behind the scenes.

```python
it = iter(["a", "b", "c"])
print(next(it))
print(next(it))
print(list(it))
```

```output
a
b
['c']
```

After two `next()` calls, only `"c"` is left for `list()` to collect.

## What a `for` loop really does

These two do the same thing:

```python
for x in [1, 2]:
    print(x)

it = iter([1, 2])
while True:
    try:
        x = next(it)
    except StopIteration:
        break
    print(x)
```

```output
1
2
1
2
```

## The two-argument form

`iter(func, sentinel)` calls `func()` over and over until it returns `sentinel`.

```python
data = [4, 7, 0, 9]
for n in iter(lambda: data.pop(0), 0):
    print(n)
```

```output
4
7
```

It stopped at `0` and never reached `9`. This is handy for reading chunks until an empty one.
