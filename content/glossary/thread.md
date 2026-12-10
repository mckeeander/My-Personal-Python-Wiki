---
title: thread
summary: A separate line of execution inside one program, running alongside the others.
aliases: [threads, threading, multithreading]
related: [GIL, "Async & await"]
status: draft
---
A **thread** lets part of a program run at the same time as the rest, for example downloading files while the program keeps responding. The `threading` module creates them.

Because of the [[GIL]], threads in standard Python don't speed up heavy calculations, but they help when the program spends time waiting on files or the network. Threads share memory, so two threads changing the same data need a lock. For most waiting-on-network jobs, [[Async & await]] is simpler.
