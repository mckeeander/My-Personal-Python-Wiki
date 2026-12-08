---
title: Assignment operators
summary: = binds a name; += -= *= and friends update in place; := assigns inside an expression.
aliases: [assignment, "=", "+=", "-=", augmented assignment, ":=", walrus, walrus operator]
related: [variable, unpacking, mutable, Arithmetic operators]
order: 4
status: draft
---
`=` makes a name refer to a value. It's a statement, not an operator that produces a value, and it never copies.

```python
x = 5
a = b = 0
name, age = "Ana", 31
first, *rest = [1, 2, 3]
print(x, a, b, name, age, first, rest)
```

```output
5 0 0 Ana 31 1 [2, 3]
```

## Augmented assignment

`x += 1` is short for `x = x + 1`. Every arithmetic and bitwise operator has one: `-=`, `*=`, `/=`, `//=`, `%=`, `**=`, `&=`, `|=`, `^=`, `<<=`, `>>=`.

```python
score = 10
score += 5
score *= 2
score //= 4
print(score)
```

```output
7
```

## Gotcha: `+=` changes lists in place

For mutable objects, `+=` modifies the object itself (it calls `__iadd__`), while `x = x + y` builds a new one. That matters when two names share the object.

```python
a = [1]
b = a
b += [2]
print(a)

c = [1]
d = c
d = d + [2]
print(c)
```

```output
[1, 2]
[1]
```

## Gotcha: `a = b = []` shares one list

```python
a = b = []
a.append("x")
print(b)
```

```output
['x']
```

Both names point at the same list. Write `a, b = [], []` for two separate ones.

## The walrus operator `:=`

`:=` (3.8+) assigns **and** returns the value, so you can use it inside an expression, like a `while` condition or a comprehension.

```python
data = [5, 3, 0, 8]
while (n := data.pop(0)) != 0:
    print("got", n)

values = [1, 9, 4, 12]
print([y for x in values if (y := x * 2) > 10])
```

```output
got 5
got 3
[18, 24]
```

It's called the walrus because `:=` looks like one on its side. Use it when it removes repetition, not everywhere.
