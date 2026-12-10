---
title: continue
summary: Skips the rest of the current loop pass and jumps to the next one.
signature: continue
related: [break, for, while, pass]
status: draft
---
`continue` stops the current iteration and goes straight back to the top of the loop for the next item.

```python
for n in range(6):
    if n % 2 == 0:
        continue
    print(n)
```

```output
1
3
5
```

## Skipping bad data

It keeps the main code from being buried in nested `if`s.

```python
lines = ["10", "", "# comment", "25"]
total = 0
for line in lines:
    if not line or line.startswith("#"):
        continue
    total += int(line)
print(total)
```

```output
35
```

## `continue` vs `break` vs `pass`

| Keyword | Effect |
|---|---|
| `continue` | skip to the next iteration |
| `break` | leave the loop entirely |
| `pass` | do nothing at all; carry on with the next line |

## Gotcha: `while` loops

In a `while` loop, make sure whatever moves the loop forward happens **before** `continue`. Otherwise you'll loop forever.

```python
i = 0
while i < 5:
    i += 1
    if i == 3:
        continue
    print(i)
```

```output
1
2
4
5
```
