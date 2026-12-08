---
title: if
summary: Runs a block of code only when a condition is true.
signature: if condition:
aliases: [if statement, elif, else]
related: [match, bool(), truthiness]
status: draft
---
`if` checks a condition. If it is true, the indented block runs. Add `elif` ("else if") for more checks and `else` for everything that's left. Python checks them top to bottom and runs **only the first** branch that matches.

```python
score = 72

if score >= 90:
    print("A")
elif score >= 70:
    print("C or better")
else:
    print("needs work")
```

```output
C or better
```

## Conditions don't have to be True or False

Any value can be a condition. Empty things (`0`, `""`, `[]`, `{}`, `None`) count as false. Almost everything else counts as true.

```python
items = []
if not items:
    print("the list is empty")
```

```output
the list is empty
```

## One-line form

A conditional expression picks between two values: `a if condition else b`.

```python
age = 20
label = "adult" if age >= 18 else "minor"
print(label)
```

```output
adult
```

> **Note:** `elif` and `else` aren't separate entries here; they only exist as part of an `if` (or a loop, or `try`).
