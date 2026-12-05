---
name: github-actions
description: Create the GitHub Actions CI workflow for Linux, Windows and macOS. Use after build-and-test.
---

# github-actions

## Inputs
Existing `ci.sh` and `ci.bat`.

## Output
`.github/workflows/ci.yml`:
- `name: CI`;
- `on.push.branches`: `develop`, `master`, `'feature/**'`; `on.pull_request.branches`: `develop`, `master`;
- `permissions: contents: read`;
- one job `build`, `strategy.fail-fast: false`, matrix `os: [ubuntu-latest, windows-latest, macos-latest]`;
- steps:
  1. `actions/checkout@v4`;
  2. `actions/setup-node@v4` with `node-version: 26`;
  3. `run: bash ci.sh`, `if: runner.os != 'Windows'`;
  4. `run: .\ci.bat`, `shell: cmd`, `if: runner.os == 'Windows'`;
  5. `actions/upload-artifact@v4`: `name: hello-${{ matrix.os }}`, `path: build/hello*`, `if-no-files-found: error`.

All build and test logic stays in the scripts: no `npm` commands in the YAML. No secrets.

## Example
Input: push to `feature/lab1-hello` → 3 green jobs and 3 artifacts.

## Verify
`npx --yes js-yaml@4 .github/workflows/ci.yml` exits with code 0.

## Typical errors
- YAML parse error → fix indentation.
- `ci.sh: $'\r': command not found` → line endings must be LF (see `.gitattributes`).
