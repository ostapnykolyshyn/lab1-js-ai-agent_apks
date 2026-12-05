---
name: init
description: Orchestrator - runs git-init, create-project, create-build, create-actions, check.
agent: build-engineer
---

**Precondition:** `git --version` works and `node --version` is 26 or newer. Otherwise stop.

Execute these commands strictly in order. Before each step read its file and follow it:
1. [git-init](git-init.prompt.md)
2. [create-project](create-project.prompt.md)
3. [create-build](create-build.prompt.md)
4. [create-actions](create-actions.prompt.md)
5. [check](check.prompt.md)

**Rules:**
- Start the next step only after the previous one is `OK` or `SKIP`.
- On `FAIL` (after at most 2 fix attempts in steps 1-4; none in `check`) stop. Mark remaining steps `NOT RUN`.
- If `check` follows a successful `create-build` and no source or script changed since, still run it once.
- Re-running must not overwrite or duplicate valid files.
- Do not commit or push.

**Final report:** a table `step | status | note` and the overall result `init: PASS` or `init: FAIL`.
