---
title: constant
summary: A name whose value shouldn't change, written in UPPER_CASE by convention.
aliases: [constants]
related: [Code style (PEP 8), snake_case]
status: draft
---
A **constant** is a value that's set once and never reassigned, like `MAX_PLAYERS = 4`. Python doesn't stop you changing it. The UPPER_CASE name is a convention that tells other programmers not to.

Put constants at the top of a module, so a value used in several places only has to be changed once. [[typing]]'s `Final` lets a type checker enforce it.
