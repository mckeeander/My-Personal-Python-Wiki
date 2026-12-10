---
title: except
summary: Catches an exception raised in a try block, so you can handle it instead of crashing.
signature: except ExceptionType as name:
related: [try, finally, raise, else, as]
status: draft
---
`except` follows a [[try]] block. When code in the `try` raises an exception of the named type, Python jumps to the `except` block instead of crashing.

```python
try:
    result = 10 / 0
except ZeroDivisionError:
    result = None
    print("can't divide by zero")
print(result)
```

```output
can't divide by zero
None
```

## Several types

You can use several `except` clauses, or a tuple of types. The first clause that matches wins.

```python
def parse(text):
    try:
        return 100 / int(text)
    except ValueError:
        return "not a number"
    except ZeroDivisionError:
        return "zero"

print(parse("4"), parse("x"), parse("0"))
```

```output
25.0 not a number zero
```

## The exception object

`as err` gives you the exception, with its message.

```python
try:
    {}["missing"]
except KeyError as err:
    print(type(err).__name__, err)
```

```output
KeyError 'missing'
```

## Gotcha: catching too much

A bare `except:` or `except Exception:` catches *everything*, including typos in your own code, so it hides bugs. Catch the specific errors you expect.

```python
try:
    pirnt("hi")
except NameError as err:
    print("caught:", err)
```

```output
caught: name 'pirnt' is not defined
```

Here, catching `NameError` hid a typo. That's rarely what you want. The message has no "Did you mean: 'print'?" hint, because Python only adds that when it prints a traceback, not to the error's own text.

## `except*` (3.11+)

`except*` handles *exception groups* (several errors raised together, for example by tasks running at the same time). You'll only need it with advanced async code.
