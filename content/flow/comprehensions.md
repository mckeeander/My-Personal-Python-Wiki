---
title: Comprehensions
summary: Building lists, dicts and sets in one readable line from a loop and an optional filter.
order: 10
aliases: [list comprehension, dict comprehension, set comprehension]
related: [comprehension, Loops, Generators, map(), filter()]
status: draft
---
A comprehension is a compact way to build a collection from a loop. Read it as "**this expression**, for each item, if condition".

```python
squares = []
for n in range(6):
    if n % 2 == 0:
        squares.append(n * n)
print(squares)

print([n * n for n in range(6) if n % 2 == 0])
```

```output
[0, 4, 16]
[0, 4, 16]
```

Both do the same thing; the comprehension says it in one line, and is a little faster.

## Four kinds

```python
words = ["apple", "bob", "cherry", "bob"]
print([len(w) for w in words])
print(sorted({w for w in words}))
print({w: len(w) for w in words})
print(sum(len(w) for w in words))
```

```output
[5, 3, 6, 3]
['apple', 'bob', 'cherry']
{'apple': 5, 'bob': 3, 'cherry': 6}
17
```

The set comprehension removed the duplicate `bob`; it's wrapped in `sorted()` only because sets have no fixed order to print in. The last one is a *generator expression*: it makes values one at a time instead of building a list (see [[Generators]]).

## `if` at the end vs `if … else` at the start

A filter `if` goes at the **end** and drops items. A conditional expression goes at the **start** and transforms every item:

```python
nums = [3, -1, 4, -5]
print([n for n in nums if n > 0])
print([n if n > 0 else 0 for n in nums])
```

```output
[3, 4]
[3, 0, 4, 0]
```

## Nested loops

Multiple `for`s read in the same order as nested loops:

```python
print([(x, y) for x in "ab" for y in [1, 2]])
matrix = [[1, 2], [3, 4]]
print([n for row in matrix for n in row])
```

```output
[('a', 1), ('a', 2), ('b', 1), ('b', 2)]
[1, 2, 3, 4]
```

## When not to use one

- If it doesn't fit comfortably on one or two lines, use a normal loop.
- Don't use a comprehension only for side effects (`[print(x) for x in items]`). That builds a useless list; write a `for` loop.
