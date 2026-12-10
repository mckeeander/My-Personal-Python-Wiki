---
title: lambda
summary: Makes a small, unnamed function in a single expression.
signature: lambda parameters: expression
related: [def, sorted(), map(), filter()]
status: draft
---
`lambda` builds a function where you need it, without a name or a `def`. The body is a single expression, and its value is returned for you.

```python
square = lambda x: x * x
print(square(5))

def square_def(x):
    return x * x
print(square_def(5))
```

```output
25
25
```

The two do the same thing. Assigning a lambda to a name like this works, but style guides prefer `def` when you want a name.

## Where lambdas shine

Use it for a quick throwaway function that you pass to something else, especially a `key=`.

```python
people = [("Ana", 31), ("Ben", 27), ("Cal", 45)]
print(sorted(people, key=lambda p: p[1]))
print(max(people, key=lambda p: p[1])[0])
```

```output
[('Ben', 27), ('Ana', 31), ('Cal', 45)]
Cal
```

## Limits

- Only one expression: no statements, no `if` blocks, no loops (a conditional expression like `a if c else b` is fine).
- No name, so tracebacks only say `<lambda>`.

If a lambda gets hard to read, switch to `def`.

## Gotcha: lambdas in a loop

A lambda looks up variables when it's **called**, not when it's made.

```python
funcs = [lambda: i for i in range(3)]
print([f() for f in funcs])

funcs = [lambda i=i: i for i in range(3)]
print([f() for f in funcs])
```

```output
[2, 2, 2]
[0, 1, 2]
```

The `i=i` default saves the value when the lambda is made.
