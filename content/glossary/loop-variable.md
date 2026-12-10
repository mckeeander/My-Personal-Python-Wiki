---
title: loop variable
summary: The name a for loop assigns each item to, like item in for item in items.
aliases: [loop variables, loop counter]
related: [for, Loops]
status: draft
---
In `for item in items:`, `item` is the **loop variable**. Each time through, it's set to the next item. Assigning to it inside the loop doesn't change the list.

The loop variable still exists after the loop ends, holding the last item:

```python
for n in [1, 2, 3]:
    pass
print(n)
```

```output
3
```

When you don't need the value, call it `_`. See [[for]].
