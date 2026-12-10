---
title: Exception handling
summary: Catch and handle errors with try, except, else, finally and raise.
order: 13
aliases: [try except, error handling, exceptions]
related: [try, except, finally, raise, exception, EAFP, Custom exceptions]
status: draft
---
When something goes wrong, Python **raises** an [[exception]]. If nothing catches it, the program stops and prints a [[traceback]]. `try`/`except` lets you catch it and decide what to do instead.

```python
text = "abc"
try:
    number = int(text)
except ValueError:
    print(f"{text!r} isn't a number")
    number = 0
print(number)
```

```output
'abc' isn't a number
0
```

## The four parts

```python
def divide(a, b):
    try:
        result = a / b
    except ZeroDivisionError:
        print("  can't divide by zero")
        return None
    else:
        print("  worked")
        return result
    finally:
        print("  cleanup always runs")

print(divide(6, 3))
print(divide(1, 0))
```

```output
  worked
  cleanup always runs
2.0
  can't divide by zero
  cleanup always runs
None
```

- **try**: the code that might fail. Keep it short, so you don't catch errors you didn't expect.
- **except**: runs if a matching error happens.
- **else**: runs if **no** error happened.
- **finally**: always runs, even after `return`. Use it for clean-up.

## Catching the right thing

`except` matches the class **and all its subclasses** (see the [Errors](#/errors) tree). Catch the most specific error you can handle:

```python
data = {"a": 1}
for key in ["a", "b"]:
    try:
        print(data[key])
    except LookupError as err:
        print("missing:", err, type(err).__name__)
```

```output
1
missing: 'b' KeyError
```

`as err` gives you the exception object, so you can read its message and details.

Don't use a bare `except:` or `except Exception:` that does nothing with the error. It hides bugs, typos included.

## Several errors

```python
for value in ["5", "x", None]:
    try:
        print(int(value) * 2)
    except (ValueError, TypeError) as err:
        print("bad value:", type(err).__name__)
```

```output
10
bad value: ValueError
bad value: TypeError
```

## Raising

Use [[raise]] to report a problem yourself. Inside `except`, a bare `raise` raises the current error again, for example after you've logged it. `raise ... from err` links a new error to the one that caused it.

```python
def parse_age(text):
    try:
        age = int(text)
    except ValueError as err:
        raise ValueError(f"age must be a whole number, got {text!r}") from err
    if age < 0:
        raise ValueError("age can't be negative")
    return age

print(parse_age("30"))
try:
    parse_age("-2")
except ValueError as err:
    print(err)
```

```output
30
age can't be negative
```

## EAFP

Python style often prefers trying and catching ([[EAFP]], "easier to ask forgiveness than permission") over checking first. A check can be out of date by the time you act on it, for example when a file is deleted in between.
