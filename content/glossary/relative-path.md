---
title: relative path
summary: A file path that starts from the current folder, not from the top of the drive.
aliases: [relative paths, absolute path, absolute paths]
related: [pathlib, working directory]
status: draft
---
A **relative path** like `data/scores.csv` is looked up from the [[working directory]]: the folder you ran Python from. An **absolute path** starts at the top of the drive, like `/home/ana/data/scores.csv` or `C:\Users\Ana\data\scores.csv`, so it means the same file wherever you run the program.

Relative paths break when you run a script from a different folder. To find files next to your script, build the path from the script's own location: `Path(__file__).parent / "scores.csv"`. See [[pathlib]].
