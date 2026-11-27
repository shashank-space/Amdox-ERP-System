# Amdox ERP API Documentation

## 1. API Overview

The backend exposes REST-style HTTP APIs through the Express application.

The frontend communicates with the backend through a centralized Axios/API service.

The local development API base URL currently used by the frontend is:

```text
http://localhost:5000/api
```

For production, use the configured deployment URL rather than the local address.

## 2. Authentication

Protected requests use an Authorization header:

```http
Authorization: Bearer <JWT>
```

The authentication middleware validates the token and establishes the authenticated user context.

The authenticated context includes tenant information and authorization data used by protected modules.

## 3. Response Principles

API responses should:

- Return an appropriate HTTP status code.
- Return JSON.
- Avoid exposing internal secrets or stack traces.
- Use consistent success/error structures where implemented by the backend.
- Clearly communicate validation and authorization failures.

## 4. Main API Areas

The application is organized into API areas corresponding to ERP modules.

| Area | Purpose |
|---|---|
| Auth | Login and authentication |
| Users | User management |
| Tenants | Tenant/company management |
| Finance | Ledger and financial operations |
| HR | Employee and HR operations |
| Supply Chain | Procurement, inventory, vendors |
| Projects | Project management |
| Dashboard | Aggregated dashboard data |
| Notifications | Application notifications |
| Settings | Roles, permissions, tenant settings |

## 5. Authentication Example

```http
POST /api/auth/login
Content-Type: application/json

{
  "email": "user@example.com",
  "password": "********"
}
```

A successful login returns authentication information used by the frontend for subsequent protected requests.

Do not place real credentials in documentation, source control, screenshots, or API examples.

## 6. Protected Request Example

```http
GET /api/<protected-resource>
Authorization: Bearer <JWT>
```

The backend authentication middleware verifies the token before the protected controller is executed.

## 7. Tenant-Aware Requests

Tenant-owned resources must be filtered using the authenticated tenant context.

A client should not be able to bypass tenant isolation simply by changing a tenant identifier in a request body or query string.

## 8. Finance / General Ledger

The General Ledger is a tenant-aware finance feature.

A journal entry contains information such as:

- Entry number
- Date
- Description
- Debit account
- Credit account
- Amount
- Tenant

The frontend General Ledger page communicates with the backend finance API through the finance service.

## 9. Employees

Employee management is exposed through the HR module.

Typical operations include:

- List employees
- Get employee details
- Create employee
- Update employee
- Delete employee

Exact route names should always be taken from the current backend route files.

## 10. Projects

Project management is exposed through the project module.

Typical operations include:

- List projects
- Get project details
- Create project
- Update project
- Delete project

Project data must remain tenant-scoped.

## 11. Dashboard

The dashboard API provides aggregated values used by the frontend dashboard.

Typical data categories include:

- Employee count
- Project count
- Revenue-related aggregation
- Inventory count
- Project status information
- Chart data

The dashboard should derive business values from backend data rather than relying on permanent hard-coded KPI values.

## 12. HTTP Status Codes

| Status | Meaning |
|---:|---|
| 200 | Successful request |
| 201 | Resource created |
| 400 | Invalid request |
| 401 | Authentication required/invalid |
| 403 | Authenticated but not authorized |
| 404 | Resource not found |
| 409 | Conflict |
| 422 | Validation failure, when used |
| 500 | Internal server error |

## 13. API Verification

When adding or changing an endpoint, verify:

1. Route registration.
2. Authentication middleware.
3. Controller implementation.
4. Service logic.
5. Repository query.
6. Tenant filtering.
7. Validation.
8. Error handling.
9. Frontend service integration.
10. UI success/error states.

> Note: The architecture source describes the planned route organization but does not provide a complete final endpoint inventory. Therefore this document intentionally avoids inventing route names for every module. The authoritative endpoint list is the current `backend/src/routes` implementation.

