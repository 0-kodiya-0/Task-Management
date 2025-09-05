# Contributing to Task Management

Thank you for contributing! To maintain code quality and ensure a smooth workflow, please follow the guidelines below.

---

## 1. Setting Up

When working in this monorepo, follow these guidelines:

- **Install all dependencies for the entire repo** (frontend and backend) from the root:

```bash
npm install
```

- **Install a package for a specific workspace** (frontend or backend) from the root:

```bash
npm install <package-name> --workspace <workspace-name>
```

For example, to install `axios` in the frontend workspace:

```bash
npm install axios --workspace frontend
```

- Always run commands from the **root directory** of the repository to ensure workspaces are recognized correctly.

---

## 2. Running Tests

### Frontend

- Test files are located in `frontend/src/test`.
- Each test file has a `__test__` folder at the root containing the actual test code.
- Run tests from the root using:

```bash
npm run test:frontend
```

### Backend

- Test files are located in `backend/tests`.
- Run backend tests from the root using:

```bash
npm run test:backend
```

### End-to-End Tests

- Playwright tests are located in the root `e2e` folder (if used).
- Run all e2e tests with:

```bash
npm run test:e2e
```

---

## 3. Committing Code

- Follow conventional commit messages:

```
<type>(<scope>): <short description>
```

**Types** can include:

- `feat` – A new feature
- `fix` – A bug fix
- `chore` – Changes to build process, scripts, or tooling
- `docs` – Documentation updates
- `refactor` – Code refactoring without changing behavior
- `test` – Adding or updating tests

**Example:**

```
feat(task): allow toggling task completion
```

---

## 4. Before Pushing / Creating a Pull Request

1. Ensure your branch is up to date:

```bash
git pull origin main
```

2. Run the full local CI pipeline to make sure everything works:

```bash
npm run ci:local
```

This will:

- Clean and reinstall dependencies
- Run linting
- Run frontend, backend, and e2e tests
- Build frontend and backend

3. Only push and open a pull request if all checks pass.

---

## 5. General Guidelines

- Write clean, readable, and modular code.
- Keep commit messages meaningful and descriptive.
- Ensure all new features are covered by tests.
- Review changes carefully before submitting a pull request.
