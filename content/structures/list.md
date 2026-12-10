---
title: list
summary: An ordered, changeable sequence of items, written with square brackets.
signature: list(iterable=())
aliases: [lists]
related: [tuple, len(), for, IndexError]
order: 01
status: draft
---
A list holds items in order. You can add, remove and replace items after it's made, so it's mutable. Items can be any type, and you can mix types.

```python
nums = [3, 1, 2]
nums.append(5)
nums[0] = 10
print(nums)
print(nums[1], nums[-1])
```

```output
[10, 1, 2, 5]
1 5
```

Negative indexes count from the end: `-1` is the last item.

## Slicing

`list[start:stop:step]` makes a **new** list. `stop` is not included.

```python
letters = ["a", "b", "c", "d", "e"]
print(letters[1:3])
print(letters[::2])
print(letters[::-1])
```

```output
['b', 'c']
['a', 'c', 'e']
['e', 'd', 'c', 'b', 'a']
```

## Methods

Lists have 11 methods. Most change the list **in place** and return `None`.

### list.append()

Adds one item to the end.

```python
nums = [1, 2]
nums.append(3)
nums.append([4, 5])
print(nums)
```

```output
[1, 2, 3, [4, 5]]
```

Appending a list adds it as a single item. To add each item, use `extend()`.

### list.extend()

Adds every item from an iterable to the end. It's the same as `items += other`.

```python
nums = [1, 2]
nums.extend([3, 4])
nums.extend("ab")
print(nums)
```

```output
[1, 2, 3, 4, 'a', 'b']
```

### list.insert()

`insert(i, x)` puts `x` before position `i`. On long lists, inserting near the front is slow because everything after it has to shift. See [[deque]].

```python
letters = ["a", "c"]
letters.insert(1, "b")
letters.insert(0, "start")
letters.insert(99, "end")
print(letters)
```

```output
['start', 'a', 'b', 'c', 'end']
```

### list.pop()

`pop(i=-1)` removes the item at `i` and **returns** it. With no argument, it takes the last item.

```python
stack = ["a", "b", "c"]
print(stack.pop())
print(stack.pop(0))
print(stack)
```

```output
c
a
['b']
```

Popping from an empty list raises `IndexError`.

### list.remove()

`remove(x)` deletes the **first** item equal to `x`. It raises `ValueError` if there isn't one.

```python
pets = ["cat", "dog", "cat"]
pets.remove("cat")
print(pets)
pets.remove("fish")
```

```output
['dog', 'cat']
Traceback (most recent call last):
  File "<string>", line 4, in <module>
ValueError: list.remove(x): x not in list
```

### list.clear()

Removes every item, leaving the same list object empty. Other names that refer to it see the change.

```python
a = [1, 2, 3]
b = a
a.clear()
print(a, b)
```

```output
[] []
```

### list.index()

`index(x, start=0, end=len)` returns the position of the first `x`. It raises `ValueError` if `x` is missing, so check with `in` first if you're not sure.

```python
colors = ["red", "green", "blue", "green"]
print(colors.index("green"), colors.index("green", 2))
```

```output
1 3
```

### list.count()

Returns how many items equal `x`.

```python
print([1, 2, 2, 3, 2].count(2))
```

```output
3
```

### list.sort()

`sort(key=None, reverse=False)` sorts the list in place and returns `None`. It takes the same `key` and `reverse` as [[sorted()]].

```python
words = ["banana", "Fig", "apple"]
words.sort(key=str.lower)
print(words)
words.sort(key=len, reverse=True)
print(words)
```

```output
['apple', 'banana', 'Fig']
['banana', 'apple', 'Fig']
```

### list.reverse()

Reverses the list in place and returns `None`. For a reversed copy, use `items[::-1]` or [[reversed()]].

```python
nums = [1, 2, 3]
nums.reverse()
print(nums)
```

```output
[3, 2, 1]
```

### list.copy()

Returns a shallow copy. It's the same as `items[:]` or `list(items)`.

```python
a = [1, [2, 3]]
b = a.copy()
b.append(4)
b[1].append(99)
print(a, b)
```

```output
[1, [2, 3, 99]] [1, [2, 3, 99], 4]
```

The inner list is shared. That's what *shallow* means.

## Gotcha: methods that change the list return None

`sort()`, `append()` and the other changing methods change the list itself and return `None`. Assigning their result is a very common bug. When you want a new sorted list, use [[sorted()]].

```python
nums = [3, 1, 2]
result = nums.sort()
print(result)
print(nums)
```

```output
None
[1, 2, 3]
```

## Gotcha: two names, one list

Assigning a list to another name doesn't copy it. Both names refer to the same list.

```python
a = [1, 2]
b = a
b.append(3)
print(a)
c = a.copy()
c.append(4)
print(a, c)
```

```output
[1, 2, 3]
[1, 2, 3] [1, 2, 3, 4]
```
