---
title: Loops
summary: Repeating code with for and while, plus break, continue and the loop else.
order: 02
aliases: [while loop, iteration]
related: [for, while, break, continue, range(), enumerate(), zip()]
status: reviewed
---
Python has two loops:

- **`for`** goes through the items of something [[iterable]]: a list, string, range, file, dict.
- **`while`** keeps going as long as a condition is true.

Use `for` when you know what you're looping over; `while` when you're waiting for something to happen.

```python
for name in ["Ana", "Ben"]:
    print("hi", name)

n = 3
while n > 0:
    print(n)
    n -= 1
```

```output
hi Ana
hi Ben
3
2
1
```

## Looping with helpers

There are built-in tools to manage index numbers:

```python
names = ["Ana", "Ben", "Cal"]
ages = [31, 27, 40]

for i in range(2):
    print("round", i)
for i, name in enumerate(names, start=1):
    print(i, name)
for name, age in zip(names, ages):
    print(name, age)
for name in reversed(names):
    print(name)
```

```output
round 0
round 1
1 Ana
2 Ben
3 Cal
Ana 31
Ben 27
Cal 40
Cal
Ben
Ana
```

`start=1` only changes the number `i` counts from. No items are skipped: `Ana` is still first, numbered 1 instead of 0.

Writing `for i in range(len(names)):` and then `names[i]` works, but `enumerate` says it simply.

## `break` and `continue`

[[break]] leaves the loop immediately; [[continue]] skips to the next round.

```python
for n in [4, 7, -1, 9, 0, 3]:
    if n < 0:
        continue
    if n == 0:
        break
    print(n)
```

```output
4
7
9
```

## The loop `else`

A loop's `else` runs only if the loop finished **without** `break`. It's ideal for searches:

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

## Looping over a dict

```python
stock = {"apples": 3, "pears": 0}
for fruit, count in stock.items():
    print(f"{fruit}: {count}")
```

```output
apples: 3
pears: 0
```

## Common mistakes

- Changing a list's length while looping over it skips items, and with a dict it raises [[RuntimeError]]. Loop over a copy, or build a new list.
- A `while` loop whose condition never becomes false runs forever. Press Ctrl+C to stop it.
