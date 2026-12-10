---
title: anonymous function
summary: A function with no name, made with lambda.
aliases: [anonymous functions]
related: [lambda, Higher-order functions]
status: draft
---
An **anonymous function** is a function without a name. In Python you make one with [[lambda]]. It's used for short functions you pass straight to something else:

```python
words = ["kiwi", "fig", "banana"]
print(sorted(words, key=lambda w: len(w)))
```

```output
['fig', 'kiwi', 'banana']
```

If you'd give it a name, use [[def]] instead.
