---
name: create-actions
description: Create the CI workflow.
agent: build-engineer
---

**Precondition:** `ci.sh` and `ci.bat` exist.

**Actions:** read and apply the skill [github-actions](../skills/github-actions/SKILL.md).

**Files:** `.github/workflows/ci.yml`.
**Verify:** `npx --yes js-yaml@4 .github/workflows/ci.yml` exits with code 0.
**On error:** report `create-actions: FAIL — <reason>` and stop.
