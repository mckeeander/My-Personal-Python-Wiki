---
title: case
summary: One pattern inside a match statement, with an optional if guard.
signature: case pattern if guard:
since: 3.10
related: [match, _, if]
status: draft
---
Each `case` inside a [[match]] holds one pattern. Patterns can be:

| Pattern | Example | Matches |
|---|---|---|
| literal | `case 0:` | exactly that value |
| or | `case "y" \| "yes":` | any of them |
| capture | `case x:` | anything, and names it `x` |
| wildcard | `case _:` | anything, no name |
| sequence | `case [first, *rest]:` | lists/tuples of that shape |
| mapping | `case {"type": "click"}:` | dicts containing those keys |
| class | `case Point(x=0):` | instances with those attributes |

## Guards

Add `if` after the pattern for an extra condition:

```python
def sign(n):
    match n:
        case 0:
            return "zero"
        case x if x > 0:
            return "positive"
        case _:
            return "negative"

print(sign(0), sign(7), sign(-2))
```

```output
zero positive negative
```

## Matching dicts

A mapping pattern only needs the listed keys to be there. Extra keys are fine.

```python
event = {"type": "click", "x": 10, "y": 20}
match event:
    case {"type": "click", "x": x, "y": y}:
        print(f"click at {x},{y}")
    case {"type": "key"}:
        print("key press")
```

```output
click at 10,20
```

## Gotcha: a bare name always matches

`case RED:` doesn't compare with a variable called `RED`. It captures the value into a new variable called `RED`, so it matches everything. To compare against a constant, use a dotted name like `Color.RED`.
