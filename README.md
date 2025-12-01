# Intern Shopping - Mini Project

Simple React + TypeScript shopping demo for interns. Demonstrates MVVM pattern, OOP models, stateful cart, and basic form validation.

Prereqs

- Node >= 18

Install (npm)

```bash
npm install
```

Run (dev)

```bash
npm start
```

Scripts (npm)

- `npm run lint` - run ESLint
- `npm run format` - run Prettier

Notes

- A `yarn.lock` file may be present. If you prefer `npm` you can delete `yarn.lock` and run `npm install` to generate `package-lock.json`.
- ESLint rules disallow `any`, unused imports/variables, and enforce basic TS hygiene.

Key Structure

- `src/domain` - models and services (OOP)
- `src/viewmodels` - MVVM viewmodels for each screen
- `src/ui/views` - React views (1 screen = 1 view model)

Contribution

- Please read `CONTRIBUTING.md` for commit and branch conventions.

Pushing to GitHub

- This repository can be pushed to GitHub. If you have `gh` installed and authenticated, run:

```bash
gh repo create --public --source=. --remote=origin --push
```

Or add a remote and push manually:

```bash
git remote add origin <git@github.com:owner/repo.git>
git push -u origin main
```
