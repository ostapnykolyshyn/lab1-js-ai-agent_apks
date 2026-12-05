---
name: git-init
description: Check the repository and .gitignore, show Git status.
agent: build-engineer
---

**Precondition:** `git` is installed.

**Actions:**
1. `git rev-parse --is-inside-work-tree`; run `git init` only if this is not a repository.
2. Read `.gitignore` line by line, ignoring surrounding spaces and CR. Required entries: `node_modules/`, `build/`, `coverage/`, `.env`, `*.log`. Append only entries that are absent. If none are absent, do not write to the file at all.
3. `git status --short --branch`.

**Files:** `.gitignore`.
**Verify:** `git check-ignore build/x node_modules/x` prints both paths.
**On error:** report `git-init: FAIL — <reason>` and stop.
