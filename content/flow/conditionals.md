---
title: Conditionals
summary: Choose what code runs with if, elif, else, conditional expressions and match.
order: 01
aliases: [branching]
related: [if, elif, else, match, truthy, comparison]
status: reviewed
---
```python
temp = 18

if temp > 25:
    print("hot")
elif temp > 15:
    print("mild")
else:
    print("cold")
```

```output
mild
```

Python checks each condition from the top and runs the **first** block whose condition is true.

## Conditions don't need to be `True` or `False`

`if` accepts any value and asks whether it's [[truthy]]. Empty things, zero and `None` count as false:

```python
for value in [0, 7, "", "hi", [], [4], None]:
    print(repr(value), "->", "yes" if value else "no")
```

```output
0 -> no
7 -> yes
'' -> no
'hi' -> yes
[] -> no
[4] -> yes
None -> no
```

So `if items:` translates to "if the list isn't empty".

## The one-line version

A *conditional expression* picks between two values. Use it for short choices.

```python
age = 15
ticket = "child" if age < 16 else "adult"
print(ticket)
```

```output
child
```

## Combining conditions

`and`, `or` and `not` join conditions, and comparisons can be chained:

```python
score = 72
print(score >= 50 and score < 80)
print(50 <= score < 80)
```

```output
True
True
```

## When there are many cases: `match`

For comparing one value against many shapes or constants, [[match]] is often clearer than a long `elif` chain.

```python
command = "go north"
match command.split():
    case ["go", direction]:
        print("walking", direction)
    case ["quit"]:
        print("bye")
    case _:
        print("unknown command")
```

```output
walking north
```

## Common mistakes

- Don't use `=` (assignment) or you'll get a [[SyntaxError]]. Use `==` (comparison) instead.
- `if x == 1 or 2:` is **always** true, because it means `(x == 1) or 2`. Write `if x in (1, 2):`.
