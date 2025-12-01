# Contribution Guidelines

Follow these simple conventions so PR reviews and history stay consistent.

Commit message types (use these prefixes):

- `feat:` — new feature (e.g. `feat: add login viewmodel`)
- `fix:` — bug fix (e.g. `fix: correct cart total calculation`)
- `chore:` — maintenance, tooling, formatting (e.g. `chore: bump deps`)

Branch naming:

- Feature branches: `features/<function-or-feature-name>` (e.g. `features/add-login`)
- Fix branches: `fix/<short-description>` or `fix/change-<thing>` (e.g. `fix/change-auth-flow`)
- Chore branches: `chore/<short-description>` (e.g. `chore/update-deps`)

Pull Requests

- Open PRs from a branch following the naming above.
- The CI will run lint and the PR AI review script; fix issues before merging.

Style and Patterns

- Use MVVM: 1 view per viewmodel. Keep UI code in `src/ui` and viewmodels in `src/viewmodels`.
- Avoid `any` in TypeScript. Prefer explicit types and small DTOs/DAOs for API boundaries.
- Keep code modular and OOP for domain models and services.
