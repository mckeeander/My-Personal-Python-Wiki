---
title: ExceptionGroup
summary: Several ordinary exceptions raised together, for example by tasks running at the same time. Handled with except*.
signature: ExceptionGroup(message, exceptions)
since: 3.11
parent: BaseExceptionGroup
related: [BaseExceptionGroup, except, async]
status: draft
---
When several things fail at once, for example tasks in an `asyncio.TaskGroup`, Python raises them together as one `ExceptionGroup`. It inherits from both [[BaseExceptionGroup]] and [[Exception]].

`except*` (with a star) picks out the exceptions of one type from the group. You can use it several times.

```python
try:
    raise ExceptionGroup("batch failed", [ValueError("bad row"), KeyError("id"), ValueError("bad date")])
except* ValueError as group:
    print("value errors:", [str(e) for e in group.exceptions])
except* KeyError as group:
    print("key errors:", [str(e) for e in group.exceptions])
```

```output
value errors: ['bad row', 'bad date']
key errors: ["'id'"]
```

Unlike a normal `except`, more than one `except*` clause can run.

## Splitting a group

```python
group = ExceptionGroup("errors", [ValueError(1), TypeError(2)])
match, rest = group.split(ValueError)
print(match.exceptions, rest.exceptions)
```

```output
(ValueError(1),) (TypeError(2),)
```
