---
title: AssertionError
summary: Raised when an assert statement's condition is false.
parent: Exception
related: [assert, raise]
status: draft
---
An `assert condition, message` that fails raises `AssertionError` with the message.

```python
balance = -5
assert balance >= 0, f"balance went negative: {balance}"
```

```output
Traceback (most recent call last):
  File "<string>", line 2, in <module>
AssertionError: balance went negative: -5
```

It means something the programmer was sure of turned out to be false. That's a bug, not bad input. Test frameworks like pytest report failing tests as `AssertionError`s.

Asserts are removed when Python runs with `-O`, so never use them to check user input. Raise a [[ValueError]] instead. See [[assert]].
