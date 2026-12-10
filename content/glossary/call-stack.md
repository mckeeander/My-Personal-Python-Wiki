---
title: call stack
summary: The list of function calls that are running right now, newest on top.
aliases: [stack frame]
related: [traceback, RecursionError]
status: draft
---
Each time a function is called, Python adds a *frame* to the **call stack** to hold that call's local variables. When the function returns, its frame is removed. The [[traceback]] you see after an error is a printout of the call stack at that moment.

Each frame uses memory, so a function that calls itself too many times fills the stack and raises [[RecursionError]].
