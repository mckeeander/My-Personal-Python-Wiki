---
title: random
summary: Pseudo-random numbers and choices: dice rolls, picking items, shuffling and sampling.
signature: import random
related: [math, list, range]
order: 09
status: draft
---
`random` makes numbers that *look* random. They come from a formula that starts from a **seed**, and the same seed always gives the same sequence. That's why they're called pseudo-random.

Every example below calls `random.seed()` first, so its output is the same each time and the wiki can check it. In your own programs, leave the seed out and you'll get different results each run.

> **Not for secrets:** don't use `random` for passwords, tokens or anything security-related. Its numbers can be predicted. Use the `secrets` module instead.

### random.seed()

Sets the starting point. The same seed gives the same "random" numbers, which is useful for tests and for repeating a simulation exactly.

```python
import random

random.seed(1)
print(random.randint(1, 6), random.randint(1, 6), random.randint(1, 6))
random.seed(1)
print(random.randint(1, 6), random.randint(1, 6), random.randint(1, 6))
```

```output
2 5 1
2 5 1
```

### random.random()

A float from 0.0 up to (but never reaching) 1.0. The other functions are built on it.

```python
import random

random.seed(42)
print(random.random())
```

```output
0.6394267984578837
```

### random.randint()

A whole number between `a` and `b`, **including both ends**. This is different from [[range()]], which stops before the end.

```python
import random

random.seed(10)
rolls = [random.randint(1, 6) for _ in range(8)]
print(rolls)
```

```output
[5, 1, 4, 4, 5, 1, 2, 4]
```

### random.uniform()

A float between `a` and `b`.

```python
import random

random.seed(8)
print(round(random.uniform(1.5, 2.5), 3))
```

```output
1.727
```

### random.choice()

Picks one item from a sequence.

```python
import random

random.seed(3)
moves = ["rock", "paper", "scissors"]
print(random.choice(moves), random.choice(moves))
```

```output
rock scissors
```

Picking from an empty list raises [[IndexError]].

### random.choices()

Picks `k` items **with replacement**, so the same item can come up more than once. `weights` makes some items more likely than others.

```python
import random

random.seed(10)
print(random.choices(["win", "lose"], weights=[1, 3], k=6))
```

```output
['lose', 'lose', 'lose', 'win', 'lose', 'lose']
```

### random.sample()

Picks `k` **different** items, like drawing lottery balls. No item can come up twice.

```python
import random

random.seed(2)
print(random.sample(range(1, 50), 6))
```

```output
[4, 6, 48, 24, 11, 43]
```

### random.shuffle()

Shuffles a list **in place**. Like `list.sort()`, it changes the list and returns [[None]].

```python
import random

random.seed(4)
cards = ["A", "K", "Q", "J"]
result = random.shuffle(cards)
print(cards, result)
```

```output
['Q', 'A', 'J', 'K'] None
```

To get a shuffled copy and keep the original, use `random.sample(cards, k=len(cards))`.
