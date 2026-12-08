---
title: Sorting
summary: sorted() vs list.sort(), key functions, reverse, sorting by several fields, and stability.
order: 25
aliases: [sort, key function, sorted]
related: [sorted(), list.sort(), Higher-order functions, min(), max()]
status: draft
---
## `sorted()` vs `.sort()`

```python
scores = [7, 2, 9, 4]
print(sorted(scores))
print(scores)
scores.sort()
print(scores)
print(scores.sort())
```

```output
[2, 4, 7, 9]
[7, 2, 9, 4]
[2, 4, 7, 9]
None
```

- [[sorted()]] **returns a new list** and works on any iterable (tuples, sets, dict keys, strings).
- [[list.sort()]] **changes the list in place** and returns `None`. Writing `scores = scores.sort()` loses your list!

## key: sort by something computed

`key` is a function applied to each item; items are sorted by its results:

```python
words = ["pear", "Fig", "banana", "apple"]
print(sorted(words, key=len))
print(sorted(words, key=str.lower))
print(sorted(words, key=len, reverse=True))
```

```output
['Fig', 'pear', 'apple', 'banana']
['apple', 'banana', 'Fig', 'pear']
['banana', 'apple', 'pear', 'Fig']
```

Without `key=str.lower`, capital letters sort before all lowercase ones.

## Sorting records

```python
people = [
    {"name": "Ana", "age": 31},
    {"name": "Ben", "age": 27},
    {"name": "Cal", "age": 31},
]
by_age = sorted(people, key=lambda p: p["age"])
print([p["name"] for p in by_age])

by_age_then_name_desc = sorted(people, key=lambda p: (-p["age"], p["name"]))
print([p["name"] for p in by_age_then_name_desc])
```

```output
['Ben', 'Ana', 'Cal']
['Ana', 'Cal', 'Ben']
```

Returning a **tuple** from `key` sorts by the first item, then the second for ties. Negating a number flips just that field's direction.

`operator.itemgetter("age")` and `operator.attrgetter("age")` are faster alternatives to those lambdas.

## Sorting is stable

Items that compare equal keep their original order. That means you can sort in several passes, least important field first:

```python
pets = [("rex", "dog"), ("tom", "cat"), ("ace", "dog"), ("kit", "cat")]
pets.sort(key=lambda p: p[0])
pets.sort(key=lambda p: p[1])
print(pets)
```

```output
[('kit', 'cat'), ('tom', 'cat'), ('ace', 'dog'), ('rex', 'dog')]
```

## Sorting a dict

Dicts keep insertion order, so build a new one from sorted items:

```python
stock = {"pears": 3, "apples": 10, "figs": 1}
print(dict(sorted(stock.items(), key=lambda kv: kv[1], reverse=True)))
```

```output
{'apples': 10, 'pears': 3, 'figs': 1}
```

## Mixed types don't sort

```python
sorted([3, "two", 1])
```

```output
Traceback (most recent call last):
  File "<string>", line 1, in <module>
TypeError: '<' not supported between instances of 'str' and 'int'
```
