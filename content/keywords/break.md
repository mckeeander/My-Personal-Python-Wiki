---
title: break
summary: Exits the nearest enclosing for or while loop immediately.
signature: break
related: [continue, for, while, else]
status: draft
---
`break` stops a loop right away. The program carries on after the loop.

```python
for n in [4, 7, 12, 3]:
    if n > 10:
        print("found", n)
        break
    print("checked", n)
print("done")
```

```output
checked 4
checked 7
found 12
done
```

`3` was never checked, because the loop ended at `12`.

## With `while True`

A common pattern is to loop forever and `break` out when a condition is met:

```python
count = 0
while True:
    count += 1
    if count == 3:
        break
print(count)
```

```output
3
```

## Only the innermost loop

In nested loops, `break` only exits one level.

```python
for row in range(3):
    for col in range(3):
        if col == 1:
            break
        print(row, col)
```

```output
0 0
1 0
2 0
```

To leave several loops at once, put them in a function and `return`.

## `break` and `else`

A loop's [[else]] block runs only if the loop finished *without* a `break`.
