---
title: hash table
summary: The structure behind dicts and sets: it uses hashes to find keys almost instantly.
aliases: [hash tables, hash map]
related: [dict, set, hashable]
status: draft
---
A **hash table** stores items in slots chosen by each key's [[hashable|hash]]. To look a key up, Python works out its hash and goes straight to that slot instead of checking every item. That's why `key in some_dict` is fast however big the dict is, and why keys must be hashable.

[[dict]] and [[set]] are both hash tables.
