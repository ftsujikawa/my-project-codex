# Repository Guidelines

## Project Structure & Module Organization

- `src/auth_service.py` contains the authentication service, user/result dataclasses, repository protocol, and in-memory repository.
- `tests/` contains the pytest suite: `unit/` isolates service behavior, `integration/` checks repository and bcrypt interactions, and `e2e/` exercises the public registration flow. `tests/test_auth.py` contains the basic smoke test.
- `docs/adr/` stores architecture decision records. Add significant design decisions using `docs/adr/template.md` and update `docs/adr/README.md`.
- `pytest.ini` defines the test root and the `unit`, `integration`, and `e2e` markers.

## Build, Test, and Development Commands

This repository has no separate build step or application entry point. Use the project virtual environment when available:

```bash
.venv/bin/python -m pytest                 # Run the complete suite
.venv/bin/python -m pytest -m unit         # Run fast unit tests
.venv/bin/python -m pytest -m integration  # Run repository/hash integration tests
.venv/bin/python -m pytest -m e2e          # Run end-to-end tests
```

If `.venv` is unavailable, use `python3 -m pytest` with the required dependencies installed.

## Coding Style & Naming Conventions

Follow standard Python style: four-space indentation, type annotations, `snake_case` for functions and variables, `PascalCase` for classes, and descriptive `test_...` names. Keep service dependencies behind protocols or small test doubles. Format imports consistently and preserve the existing concise module layout; no formatter or linter is configured, so review changes manually.

## Testing Guidelines

Every behavior change should include or update a pytest test. Mark tests with `@pytest.mark.unit`, `integration`, or `e2e` according to scope. Test observable results and repository effects; avoid asserting implementation details unless the behavior is security-critical. The full suite must pass before opening a pull request.

## Security & Configuration Tips

Never store or assert plaintext passwords in persistent data. Authentication currently hashes passwords with bcrypt; preserve that boundary when changing the service. Do not commit credentials, local environment files, caches, or virtual-environment contents.

## Commit & Pull Request Guidelines

This checkout has no readable Git history, so no existing commit convention can be verified. Use a short, imperative subject (for example, `Add duplicate email validation`) and keep unrelated changes separate. Pull requests should explain the behavior change, link the relevant issue or ADR when applicable, list validation commands and results, and include screenshots only when user-facing output is added.
