---
title: side effect
summary: Anything a function does besides returning a value: printing, changing data, writing files.
aliases: [side effects]
related: [pure function, "Mutability & references"]
status: draft
---
A **side effect** is a change a function makes outside itself: printing, changing a global variable, modifying a list it was given, writing a file, sending a request.

```python
def add_item(basket, item):
    basket.append(item)   # side effect: changes the caller's list

shopping = []
add_item(shopping, "milk")
print(shopping)
```

```output
['milk']
```

Side effects are often the point of a function. Just make them obvious from its name, because surprise changes cause bugs. See [[pure function]].
