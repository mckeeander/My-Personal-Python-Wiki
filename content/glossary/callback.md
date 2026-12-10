---
title: callback
summary: A function you pass to other code so it can call it later.
aliases: [callbacks]
related: [Higher-order functions, first-class object]
status: draft
---
A **callback** is a function you hand to some other code, which calls it for you at the right moment. You pass the function itself, without `()`:

```python
def shout(word):
    return word.upper() + "!"

print(list(map(shout, ["hi", "bye"])))
```

```output
['HI!', 'BYE!']
```

`key=` in [[sorted()]] and the function in [[map()]] are callbacks. So are the functions a button runs when it's clicked.
