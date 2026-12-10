---
title: self
summary: The conventional name for a method's first parameter: the instance the method was called on.
related: [method, class, instance]
status: draft
---
When you call `obj.method()`, Python passes `obj` as the method's first argument. By convention, that parameter is called **self**. It's how a method gets to the object's own data.

```python
class Account:
    def __init__(self, balance):
        self.balance = balance
    def deposit(self, amount):
        self.balance += amount

acct = Account(10)
acct.deposit(5)
Account.deposit(acct, 5)
print(acct.balance)
```

```output
20
```

`acct.deposit(5)` and `Account.deposit(acct, 5)` are the same call. `self` isn't a keyword (any name would work), but every Python programmer expects `self`, so always use it.
