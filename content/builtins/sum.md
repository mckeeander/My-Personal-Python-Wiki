---
title: sum()
summary: Adds up all the numbers in an iterable, optionally starting from a given value.
signature: sum(iterable, /, start=0)
related: [len(), max(), min(), map()]
status: draft
---
`sum()` adds the items of an iterable together, starting from `start` (0 by default).

```python
print(sum([1, 2, 3, 4]))
print(sum(range(101)))
print(sum([0.5, 0.25], start=10))
print(sum([]))
```

```output
10
5050
10.75
0
```

## Sums with a generator expression

```python
prices = {"apple": 0.5, "fig": 1.25, "kiwi": 0.75}
print(sum(prices.values()))
print(sum(len(w) for w in ["ox", "bear", "cat"]))
print(sum(n for n in range(10) if n % 2 == 0))
```

```output
2.5
9
20
```

## Averages

There's no built-in average; divide by the count, or use the `statistics` module.

```python
scores = [72, 88, 95]
print(sum(scores) / len(scores))
```

```output
85.0
```

## More accurate float sums (3.12+)

Since Python 3.12, `sum()` uses a more careful method for floats, so tiny rounding errors don't pile up.

```python
print(sum([0.1] * 10))
```

```output
1.0
```

Adding `0.1` ten times in a loop gives `0.9999999999999999`.

## Gotcha: not for strings

```python
print("".join(["a", "b", "c"]))
sum(["a", "b"], "")
```

```output
abc
Traceback (most recent call last):
  File "<string>", line 2, in <module>
TypeError: sum() can't sum strings [use ''.join(seq) instead]
```
