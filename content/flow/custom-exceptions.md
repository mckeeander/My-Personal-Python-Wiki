---
title: Custom exceptions
summary: Defining your own exception classes so callers can catch your errors specifically.
order: 14
aliases: [custom exception, user-defined exception]
related: [Exception handling, Exception, class, raise]
status: draft
---
Built-in errors describe Python's problems. Your program has its own: an account with too little money, a level that doesn't exist. A custom exception class gives that problem a **name** callers can catch.

```python
class InsufficientFunds(Exception):
    pass

def withdraw(balance, amount):
    if amount > balance:
        raise InsufficientFunds(f"need {amount - balance} more")
    return balance - amount

try:
    withdraw(50, 80)
except InsufficientFunds as err:
    print("declined:", err)
```

```output
declined: need 30 more
```

Always inherit from [[Exception]] (or a subclass of it), never from `BaseException`. Name it with an `Error` suffix if it's an error, unlike this example.

## A family of errors

Give your project one base class, and make specific errors subclasses. Callers can then catch one problem or all of them:

```python
class ShopError(Exception):
    """Base class for errors in this shop."""

class OutOfStock(ShopError):
    pass

class InvalidCoupon(ShopError, ValueError):
    pass

for problem in [OutOfStock("no pears"), InvalidCoupon("EXPIRED10")]:
    try:
        raise problem
    except ShopError as err:
        print(type(err).__name__, "-", err)

print(issubclass(InvalidCoupon, ValueError))
```

```output
OutOfStock - no pears
InvalidCoupon - EXPIRED10
True
```

`InvalidCoupon` also inherits from `ValueError`, so code that already catches `ValueError` handles it too.

## Carrying extra data

Exceptions are classes, so they can hold useful attributes:

```python
class OutOfStock(Exception):
    def __init__(self, item, wanted):
        super().__init__(f"only {wanted - 1} {item} left, wanted {wanted}")
        self.item = item
        self.wanted = wanted

try:
    raise OutOfStock("pears", 4)
except OutOfStock as err:
    print(err)
    print(err.item)
```

```output
only 3 pears left, wanted 4
pears
```

Calling `super().__init__(message)` makes `str(err)` and the traceback show your message.
