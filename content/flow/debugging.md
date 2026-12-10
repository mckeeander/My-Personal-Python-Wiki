---
title: Debugging
summary: Read tracebacks, debug with print and f"{x=}", use breakpoint(), and follow a method for finding bugs.
order: 27
aliases: [debugger, pdb, breakpoint, tracebacks]
related: [traceback, breakpoint(), Exception handling, assert, Testing]
status: draft
---
Bugs are normal. Debugging is a skill you can practise: **find where what happens differs from what you expected**.

## 1. Read the traceback from the bottom

```python
def average(nums):
    return sum(nums) / len(nums)

def report(groups):
    for name, nums in groups.items():
        print(name, average(nums))

report({"a": [1, 2, 3], "b": []})
```

```output
a 2.0
Traceback (most recent call last):
  File "<string>", line 8, in <module>
  File "<string>", line 6, in report
  File "<string>", line 2, in average
ZeroDivisionError: division by zero
```

- The **last line** says what went wrong: a [[ZeroDivisionError]].
- The line above it says **where**: line 2, in `average`.
- Reading upwards shows **how you got there**: `report` called `average` with group `b`.

So the question becomes: "why was `nums` empty?" If the error is new to you, look it up in the [Errors](#/errors) section.

## 2. Look at the values

Most bugs are a value that isn't what you think it is. Print it, with `=` and `!r`, to see exactly what's there:

```python
line = "42\n"
count = line
print(f"{count=}")
print(f"{type(count)=}")
```

```output
count='42\n'
type(count)=<class 'str'>
```

The `\n` and the `str` type explain why `count + 1` fails.

## 3. Use the debugger

Put [[breakpoint()]] in your code. When Python reaches it, it pauses and gives you a `(Pdb)` prompt where you can look at anything:

```python norun
def average(nums):
    breakpoint()
    return sum(nums) / len(nums)
```

| Command | What it does |
|---|---|
| `p nums` | print a value |
| `n` | run the next line |
| `s` | step into a function call |
| `c` | carry on until the next breakpoint |
| `l` | show the code around you |
| `q` | quit |

Editors like VS Code and PyCharm have debuggers you can click through. Click left of a line number to set a breakpoint.

## 4. A method for stubborn bugs

1. **Reproduce** it every time, with the smallest input that fails.
2. **Guess** a cause, then **check** it with a print or a breakpoint. Don't change code at random.
3. **Halve** the search: check a value in the middle. If it's right there, the bug is later.
4. **Explain** the code out loud, line by line (rubber duck debugging). You'll often hear the mistake.
5. After you fix it, add a test so it can't come back.

## `assert` for your assumptions

```python
def average(nums):
    assert nums, "average() needs at least one number"
    return sum(nums) / len(nums)

average([])
```

```output
Traceback (most recent call last):
  File "<string>", line 5, in <module>
  File "<string>", line 2, in average
AssertionError: average() needs at least one number
```

An [[assert]] fails right where your assumption breaks, instead of somewhere confusing later on.
