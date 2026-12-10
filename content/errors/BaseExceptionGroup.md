---
title: BaseExceptionGroup
summary: A bundle of several exceptions raised together. It's the base of ExceptionGroup.
signature: BaseExceptionGroup(message, exceptions)
since: 3.11
parent: BaseException
related: [ExceptionGroup, except]
status: draft
---
`BaseExceptionGroup` holds a list of exceptions raised at the same time. It can contain anything, including `KeyboardInterrupt`. When every exception inside is an ordinary `Exception`, Python gives you an [[ExceptionGroup]] instead.

```python
group = BaseExceptionGroup("several", [ValueError("a"), KeyError("b")])
print(type(group).__name__)
group2 = BaseExceptionGroup("mixed", [ValueError("a"), KeyboardInterrupt()])
print(type(group2).__name__)
```

```output
ExceptionGroup
BaseExceptionGroup
```

You'll rarely create one yourself. They come from code that runs tasks at the same time. See [[ExceptionGroup]] for how to handle them.
