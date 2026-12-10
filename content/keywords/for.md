---
title: for
summary: Repeats a block of code once for each item in an iterable.
signature: for item in iterable:
aliases: [for loop]
related: [in, while, break, continue, range, enumerate, zip]
status: draft
---
A `for` loop goes through an iterable (a list, a string, a range, a dict...) and runs its body once for each item. Each time, the loop variable is set to the next item.

```python
for fruit in ["apple", "fig", "kiwi"]:
    print(fruit, len(fruit))
```

```output
apple 5
fig 3
kiwi 4
```

## Counting with `range()`

Python has no `for (i = 0; i < 3; i++)`. To loop a set number of times, loop over [[range]].

```python
for i in range(3):
    print("lap", i)
```

```output
lap 0
lap 1
lap 2
```

## Getting the position too

When you need the index as well as the item, use [[enumerate]] instead of `range(len(...))`.

```python
for position, letter in enumerate("abc", start=1):
    print(position, letter)
```

```output
1 a
2 b
3 c
```

## The `else` clause

A `for` loop can have an `else` block. It runs only if the loop finished **without** hitting `break`. The name is confusing, so think of it as "no break".

```python
for n in [3, 5, 7]:
    if n % 2 == 0:
        print("found an even number")
        break
else:
    print("no even numbers")
```

```output
no even numbers
```

## Gotchas

- Changing a list while looping over it skips items. Loop over a copy (`for x in items[:]`) or build a new list.
- The loop variable still exists after the loop ends, holding the last item.

```python
for n in range(3):
    pass
print(n)
```

```output
2
```
