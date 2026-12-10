---
title: datetime
summary: Dates, times and the gaps between them: build them, do arithmetic, and turn them into text and back.
signature: from datetime import date, datetime, timedelta
related: [String formatting, json]
order: 07
status: draft
---
The `datetime` module has a few classes that work together:

| Class | Holds | Example |
|---|---|---|
| `date` | a calendar day | `2026-12-08` |
| `datetime` | a day and a time | `2026-12-08 14:30:00` |
| `timedelta` | a length of time | `30 days` |
| `timezone` | an offset from UTC | `UTC-05:00` |

> **Naming trap:** the module and its most-used class are both called `datetime`. After `import datetime`, you write `datetime.datetime(...)`. After `from datetime import datetime`, you write `datetime(...)`. Most code uses the second form.

### datetime.date

A calendar date: year, month, day.

```python
from datetime import date

d = date(2026, 12, 8)
print(d, d.year, d.month, d.day)
print(d.weekday())   # Monday is 0
```

```output
2026-12-08 2026 12 8
1
```

`date.today()` gives today's date.

### datetime.datetime

A date and a time together. If you leave out the time parts, they're 0.

```python
from datetime import datetime

t = datetime(2026, 12, 8, 14, 30)
print(t)
print(t.date(), t.hour, t.minute)
```

```output
2026-12-08 14:30:00
2026-12-08 14 30
```

### datetime.now()

The current date and time. Its value changes every time you run it, so this example only checks what kind of thing it is.

```python
from datetime import datetime

now = datetime.now()
print(type(now).__name__, now.year >= 2026)
```

```output
datetime True
```

### datetime.timedelta

A length of time. Add one to a date to move the date. Subtract two dates to get one.

```python
from datetime import date, timedelta

start = date(2026, 12, 8)
print(start + timedelta(days=30))
print(date(2027, 1, 1) - start)
print((date(2027, 1, 1) - start).days)
```

```output
2027-01-07
24 days, 0:00:00
24
```

A `timedelta` counts days, seconds and microseconds. It has no "months" because months aren't all the same length.

### datetime.strftime()

**f**ormats a date or datetime as text, using `%` codes.

```python
from datetime import datetime

t = datetime(2026, 12, 8, 14, 30)
print(t.strftime("%d %b %Y, %H:%M"))
print(t.strftime("%A %d %B"))
print(f"{t:%Y-%m-%d}")   # the same codes work in f-strings
```

```output
08 Dec 2026, 14:30
Tuesday 08 December
2026-12-08
```

| Code | Means | Example |
|---|---|---|
| `%Y` `%m` `%d` | year, month, day as numbers | `2026` `12` `08` |
| `%B` `%b` | month name, short month name | `December` `Dec` |
| `%A` `%a` | weekday, short weekday | `Tuesday` `Tue` |
| `%H` `%M` `%S` | hour (24h), minute, second | `14` `30` `00` |
| `%I` `%p` | hour (12h), AM/PM | `02` `PM` |

### datetime.strptime()

The opposite: **p**arses text into a datetime. You describe the text's layout with the same codes.

```python
from datetime import datetime

t = datetime.strptime("08/12/2026 09:15", "%d/%m/%Y %H:%M")
print(t, t.month)
```

```output
2026-12-08 09:15:00 12
```

If the text doesn't fit the layout, you get a [[ValueError]].

### datetime.fromisoformat()

Reads the standard `YYYY-MM-DD` / `YYYY-MM-DDTHH:MM:SS` form without needing a layout. `isoformat()` writes it.

```python
from datetime import datetime

t = datetime.fromisoformat("2026-12-08T14:30:00")
print(t)
print(t.isoformat())
```

```output
2026-12-08 14:30:00
2026-12-08T14:30:00
```

## Time zones

A datetime with no time zone is "naive": Python doesn't know where in the world it is. Pass `tzinfo` to make it "aware". Then `astimezone()` converts it.

```python
from datetime import datetime, timedelta, timezone

t = datetime(2026, 12, 8, 12, 0, tzinfo=timezone.utc)
print(t)
print(t.astimezone(timezone(timedelta(hours=-5))))
```

```output
2026-12-08 12:00:00+00:00
2026-12-08 07:00:00-05:00
```

For real places (which change their clocks for daylight saving), use the `zoneinfo` module: `ZoneInfo("America/New_York")`.
