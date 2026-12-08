---
title: Testing
summary: Writing code that checks your code: assert, pytest and unittest.
order: 28
aliases: [unit tests, pytest, unittest, tests]
related: [assert, Debugging, AssertionError, Exception handling]
status: draft
---
A test is a small piece of code that runs your code and checks the result. Once written, it re-checks everything in a second, every time you change something. That's how you change code without fear of breaking it.

(This wiki does it too: `tools/check_examples.py` is a test that runs every example on these pages.)

## The simplest test: `assert`

```python
def slugify(title):
    return title.strip().lower().replace(" ", "-")

assert slugify("Hello World") == "hello-world"
assert slugify("  Python  ") == "python"
print("all tests passed")
```

```output
all tests passed
```

## pytest

`pytest` is the most popular test tool (install with `pip install pytest`). Put functions named `test_...` in files named `test_*.py`, use plain `assert`, and run `pytest`:

```python norun
# test_slugify.py
import pytest
from slugify_module import slugify

def test_spaces_become_dashes():
    assert slugify("Hello World") == "hello-world"

def test_outer_spaces_removed():
    assert slugify("  Python  ") == "python"

@pytest.mark.parametrize("title, expected", [
    ("A", "a"),
    ("Two Words", "two-words"),
])
def test_many(title, expected):
    assert slugify(title) == expected

def test_rejects_numbers():
    with pytest.raises(AttributeError):
        slugify(42)
```

```text
$ pytest
collected 5 items
test_slugify.py .....                       [100%]
5 passed in 0.01s
```

When a test fails, pytest shows both values, so you see exactly what differed.

## `unittest` (built in)

The standard library has `unittest`, which needs no install but is wordier:

```python
import unittest

def slugify(title):
    return title.strip().lower().replace(" ", "-")

class TestSlugify(unittest.TestCase):
    def test_spaces(self):
        self.assertEqual(slugify("Hello World"), "hello-world")
    def test_bad_input(self):
        with self.assertRaises(AttributeError):
            slugify(42)

result = unittest.main(argv=["x"], exit=False, verbosity=0).result
print(result.wasSuccessful(), result.testsRun)
```

```output
True 2
```

## What to test

- The **normal** case, then the **edges**: empty input, zero, one item, huge values.
- That bad input raises the right error.
- Every bug you fix: write a test that fails first, then fix the code until it passes. The bug can never silently come back.

Small functions that `return` values (instead of printing) are much easier to test, which is another reason to write them that way.
