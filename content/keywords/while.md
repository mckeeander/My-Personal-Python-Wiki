---
title: while
summary: Repeats a block of code as long as a condition stays true.
signature: while condition:
related: [for, break, continue, else]
status: draft
---
`while` checks its condition and runs the block if it's true. Then it checks again, and keeps going until the condition is false.

```python
countdown = 3
while countdown > 0:
    print(countdown)
    countdown -= 1
print("liftoff")
```

```output
3
2
1
liftoff
```

## `for` or `while`?

- Use `for` when you're going through a collection or a known number of steps.
- Use `while` when you don't know how many times in advance: "until the user quits", "until the value stops changing".

```python
n = 27
steps = 0
while n != 1:
    n = n // 2 if n % 2 == 0 else 3 * n + 1
    steps += 1
print(steps)
```

```output
111
```

## `while True` with `break`

```python
attempts = ["wrong", "nope", "secret"]
while True:
    guess = attempts.pop(0)
    if guess == "secret":
        print("unlocked")
        break
    print("try again")
```

```output
try again
try again
unlocked
```

## Gotcha: infinite loops

If nothing inside the loop ever makes the condition false, it runs forever. Press `Ctrl+C` to stop a stuck program. Make sure something changes each time through.

A `while` loop can also have an [[else]] block, which runs if the loop ends without `break`.
