---
title: match
summary: Compares a value against patterns and runs the first case that fits (structural pattern matching).
signature: match subject:
since: 3.10
related: [case, _, if, elif]
status: draft
---
`match` takes a value and tries it against a series of [[case]] patterns, top to bottom. The first pattern that fits runs. It's like a supercharged `if`/`elif` chain that can also look **inside** lists, tuples, dicts and objects.

```python
def http_status(code):
    match code:
        case 200:
            return "OK"
        case 404:
            return "Not Found"
        case 500 | 502 | 503:
            return "Server error"
        case _:
            return "Something else"

print(http_status(404), http_status(502), http_status(418))
```

```output
Not Found Server error Something else
```

`|` means "or", and [[_]] matches anything.

## Matching shapes

This is where `match` beats `if`: patterns can check structure and pull values out at the same time.

```python
def describe(command):
    match command.split():
        case ["go", direction]:
            return f"going {direction}"
        case ["take", *items]:
            return f"taking {', '.join(items)}"
        case ["quit"]:
            return "bye"
        case _:
            return "unknown command"

print(describe("go north"))
print(describe("take lamp key"))
print(describe("dance"))
```

```output
going north
taking lamp, key
unknown command
```

## A soft keyword

`match` is only a keyword at the start of a `match` statement. Elsewhere it's an ordinary name, so older code using `match` as a variable (like `re.match`) still works.
