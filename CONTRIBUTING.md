# Contributing to Amdox ERP

Thank you for contributing to Amdox ERP. This project is organized as a full-stack ERP application with a React/TypeScript frontend and a Node.js/Express/TypeScript backend using MongoDB/Mongoose.

## 1. Project Structure

The repository is organized into:

- `frontend/` — React application and UI components.
- `backend/` — Node.js/Express API, services, repositories, models, middleware, and routes.
- `docs/` — Project documentation.
- `scripts/` — Development/build/seed helper scripts.
- `docker/` — Container-related configuration.
- `.github/` — GitHub workflows and repository configuration.

The backend follows a layered approach:

`Route → Controller → Service → Repository → Model`

The frontend follows feature-oriented organization with reusable components, services, hooks, state, types, and pages.

## 2. Development Requirements

Install the versions compatible with the existing project configuration.

Typical requirements:

- Node.js
- npm
- MongoDB
- Git
- A code editor such as VS Code

Docker may be used when the local environment is configured for it.

## 3. Getting Started

1. Clone the repository.
2. Install root dependencies.
3. Install frontend/backend dependencies if they are maintained separately.
4. Create environment files from the project's `.env.example` files.
5. Configure MongoDB and application secrets.
6. Start the backend.
7. Start the frontend.
8. Verify authentication before testing protected modules.

Do not commit `.env`, credentials, JWT secrets, database passwords, API keys, or other private configuration.

## 4. Coding Standards

### TypeScript

- Prefer explicit types for public functions and service boundaries.
- Avoid `any` unless there is a documented reason.
- Keep DTO/input types close to the service or controller that owns them.
- Use existing project types instead of duplicating interfaces.

### Backend

- Keep HTTP-specific logic in controllers.
- Keep business rules in services.
- Keep database access in repositories.
- Keep Mongoose schemas/models in the model layer.
- Validate external input before it reaches business logic.
- Use the centralized error-handling approach already used by the project.
- Preserve tenant isolation for tenant-owned data.

### Frontend

- Keep API calls inside service modules.
- Keep reusable UI in components.
- Keep page-level composition in pages.
- Reuse existing types and API helpers.
- Do not put secrets in frontend code.
- Handle loading, empty, error, and success states.

## 5. Multi-Tenant Rules

Amdox ERP is designed around tenant-aware data access.

When changing a tenant-owned feature:

- Obtain the authenticated tenant context from the established authentication flow.
- Do not trust a tenant ID supplied by an untrusted client when the authenticated context is available.
- Ensure repository queries are tenant-scoped.
- Ensure create/update/delete operations cannot cross tenant boundaries.
- Test access with more than one tenant where practical.

## 6. Authentication and Authorization

Protected API requests use the application's authentication middleware.

Changes affecting:

- JWT handling
- authentication middleware
- roles
- permissions
- tenant context
- login/logout
- API interceptors

should be tested carefully because authentication failures can affect every protected module.

## 7. Git Workflow

Use focused branches such as:

- `feature/project-management`
- `fix/ledger-tenant-filter`
- `refactor/auth-middleware`
- `docs/api-documentation`

Keep commits small and meaningful.

Recommended commit format:

`type(scope): short description`

Examples:

- `feat(projects): add project update endpoint`
- `fix(auth): preserve tenant context in JWT`
- `docs(api): document ledger endpoints`

## 8. Pull Requests

A pull request should include:

- A clear description of the change.
- The affected modules.
- Any database/model changes.
- Any environment-variable changes.
- Testing performed.
- Screenshots for significant UI changes.
- Known limitations, if any.

Before opening a PR, confirm that:

- The application builds.
- Changed TypeScript files compile.
- The relevant API flows work.
- Authentication still works.
- Tenant isolation is preserved.
- No secrets were committed.

## 9. Documentation Changes

Update documentation when a change affects:

- Project setup
- Environment variables
- API behavior
- Database models
- Security
- Deployment
- Testing
- Troubleshooting
- Publicly visible functionality

Documentation should describe the implementation actually present in the repository rather than planned features that have not been implemented.

## 10. Reporting Bugs

Include:

- Expected behavior
- Actual behavior
- Steps to reproduce
- Browser/client information if relevant
- Backend logs if relevant
- API request/response information with secrets removed
- The affected module

Never include passwords, JWTs, API keys, or other credentials in an issue.

