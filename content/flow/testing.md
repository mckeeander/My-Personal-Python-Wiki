---
title: Testing
summary: Write code that checks your code: assert, pytest and unittest.
order: 28
aliases: [unit tests, pytest, unittest, tests]
related: [assert, Debugging, AssertionError, Exception handling]
status: draft
---
A test is a small piece of code that runs your code and checks the result. Once it's written, it checks everything again in a second, every time you change something. This lets you change code without worrying that you've broken it.

(This wiki has tests too: `tools/check_examples.py` runs every example on these pages.)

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

`pytest` is the most popular test tool (install it with `pip install pytest`). Put functions named `test_...` in files named `test_*.py`, use plain `assert`, and run `pytest`:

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

When a test fails, pytest shows both values, so you can see what was different.

## `unittest` (built in)

The standard library has `unittest`. It needs no install, but it takes more code:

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

- The **normal** case, then the **edge** cases: empty input, zero, one item, huge values.
- That bad input raises the right error.
- Every bug you fix. Write a test that fails first, then fix the code until it passes. The bug can't come back without you knowing.

Small functions that `return` values (instead of printing them) are much easier to test. This is another reason to write them that way.
