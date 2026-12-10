---
title: subprocess
summary: Another program started by your Python program. Run with the subprocess module.
aliases: [subprocesses, child process]
related: [exit code, os]
status: draft
---
A **subprocess** is a separate program your code starts, like running `git status` from Python. The `subprocess` module does this. Its output can be captured as text:

```python norun
import subprocess
result = subprocess.run(["git", "status"], capture_output=True, text=True)
print(result.returncode, result.stdout)
```

Pass the command as a list, not one string. Then you don't need `shell=True`, which is risky with any text that came from users. `result.returncode` is the program's [[exit code]].
