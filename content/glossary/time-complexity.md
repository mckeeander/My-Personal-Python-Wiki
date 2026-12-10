---
title: time complexity
summary: How an algorithm's running time grows as its input gets bigger. Written in big O, like O(n).
aliases: [big O, big O notation, complexity, O(n)]
related: [algorithm, set]
status: draft
---
**Time complexity** describes how much slower code gets as the input grows. It's written in *big O notation*:

| Notation | Name | Example |
|---|---|---|
| O(1) | constant | `key in some_dict`, `items[5]` |
| O(log n) | logarithmic | binary search with `bisect` |
| O(n) | linear | `x in some_list`, `sum(items)` |
| O(n log n) | | [[sorted()]] |
| O(n²) | quadratic | a loop inside a loop over the same list |

For small inputs it rarely matters. For big ones, swapping a list for a [[set]] in a membership check can turn minutes into milliseconds.
