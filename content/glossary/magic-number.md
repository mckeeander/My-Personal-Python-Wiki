---
title: magic number
summary: A raw number in code with no name to say what it means.
aliases: [magic numbers]
related: [constant]
status: draft
---
A **magic number** is a number written straight into code, where the reader has to guess what it means:

```python norun
if age >= 18:          # what's 18?
    ...

VOTING_AGE = 18
if age >= VOTING_AGE:  # clear, and only one place to change it
    ...
```

Give such numbers a name with a [[constant]].
