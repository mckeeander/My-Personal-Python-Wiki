---
title: type
summary: Defines a type alias (type Name = ...). Elsewhere, type is the built-in type().
signature: type Name = expression
since: 3.12
related: [type(), class]
status: draft
---
Since Python 3.12, `type` at the start of a line creates a **type alias**: a name for a type hint, so long hints don't have to be repeated.

```python
type Point = tuple[float, float]
type Path = list[Point]

def length(path: Path) -> int:
    return len(path)

print(length([(0.0, 0.0), (1.0, 2.0)]))
print(Point.__value__)
```

```output
2
tuple[float, float]
```

Type hints like these don't change how the code runs; they document intent and let tools such as editors and type checkers catch mistakes.

## Generic aliases

Square brackets after the name declare type parameters.

```python
type Pair[T] = tuple[T, T]

def swap(p: Pair[int]) -> Pair[int]:
    return (p[1], p[0])

print(swap((1, 2)))
```

```output
(2, 1)
```

## A soft keyword

Everywhere else, `type` is the built-in [[type()]] function. Both work in the same file:

```python
type Num = int | float
print(type(3.5))
```

```output
<class 'float'>
```
