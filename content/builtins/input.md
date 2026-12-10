---
title: input()
summary: Waits for the user to type a line, and returns it as a string.
signature: input(prompt)
related: [print(), int(), float(), str()]
status: draft
---
`input()` pauses the program, shows an optional prompt, and waits until the user presses Enter. It returns what they typed as a `str`, without the newline.

```python norun
name = input("What's your name? ")
print(f"Hello, {name}!")
```

```text
What's your name? Ana
Hello, Ana!
```

## Gotcha: it's always a string

Even when the user types a number, you get text. Convert it before doing maths.

```python norun
age = input("Age: ")          # user types 30
print(age + 1)                # TypeError: can only concatenate str (not "int") to str
print(int(age) + 1)           # 31
```

## Handling bad input

When they type something that isn't a number, `int()` raises `ValueError`. A loop with `try` asks again:

```python norun
while True:
    try:
        age = int(input("Age: "))
        break
    except ValueError:
        print("Please type a whole number.")
```

> **Note:** these examples are `norun` because they wait for typing. Never pass input to [[eval()]] to "convert" it.
