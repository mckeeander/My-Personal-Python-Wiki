---
title: file path
summary: The text that says where a file is, like data/scores.csv.
aliases: [file paths]
related: [pathlib, relative path]
status: draft
---
A **file path** names a file's location: the folders to go through, then the file name. Mac and Linux separate folders with `/`. Windows uses `\`, but Python accepts `/` there too.

[[pathlib]] handles paths as objects so you don't have to worry about separators: `Path("data") / "scores.csv"`. A path can be a [[relative path]] or an absolute one.
