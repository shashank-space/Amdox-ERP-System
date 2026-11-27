# Amdox ERP Architecture

## 1. Overview

Amdox ERP is a full-stack ERP application organized into a React frontend and a Node.js/Express backend.

```text
amdox-erp/
├── frontend/          React + TypeScript
├── backend/           Node.js + Express + TypeScript
├── docs/              Project documentation
├── docker/            Container-related configuration
├── scripts/           Development/build helpers
├── .github/           CI/CD configuration
├── docker-compose.yml
├── docker-compose.prod.yml
├── .env.example
├── README.md
└── ARCHITECTURE.md
```

The current application uses MongoDB with Mongoose for persistence.

## 2. High-Level Architecture

```text
                    ┌─────────────────────┐
                    │       Browser       │
                    │   React Frontend    │
                    └──────────┬──────────┘
                               │ HTTP/JSON
                               │ JWT
                               ▼
                    ┌─────────────────────┐
                    │   Express Backend   │
                    │      /api/*         │
                    └──────────┬──────────┘
                               │
                         Middleware
                               │
                               ▼
                    ┌─────────────────────┐
                    │       Routes        │
                    └──────────┬──────────┘
                               ▼
                    ┌─────────────────────┐
                    │    Controllers      │
                    └──────────┬──────────┘
                               ▼
                    ┌─────────────────────┐
                    │      Services       │
                    │   Business Logic    │
                    └──────────┬──────────┘
                               ▼
                    ┌─────────────────────┐
                    │    Repositories     │
                    │    Data Access      │
                    └──────────┬──────────┘
                               ▼
                    ┌─────────────────────┐
                    │ MongoDB / Mongoose  │
                    └─────────────────────┘
```

## 3. Frontend

The frontend uses React and TypeScript.

Major areas include:

- Authentication
- Dashboard
- Finance
- HR
- Supply Chain
- Projects
- Reports
- Settings
- Notifications
- Charts

The frontend keeps API communication in service modules and uses reusable components, pages, hooks, types, and application state.

Typical flow:

```text
Page
  ↓
Component
  ↓
Frontend Service
  ↓
Axios/API Client
  ↓
Backend API
```

## 4. Backend

The backend uses Node.js, Express, and TypeScript.

The backend is organized into:

```text
middleware/
controllers/
routes/
services/
models/
repositories/
validators/
utils/
types/
config/
```

The main application pattern is:

```text
Route
  ↓
Controller
  ↓
Service
  ↓
Repository
  ↓
Mongoose Model
  ↓
MongoDB
```

This separation keeps HTTP handling, business logic, and database access independent.

## 5. Authentication

Protected requests use JWT authentication.

```text
Login
  ↓
Credential Validation
  ↓
JWT Issued
  ↓
Frontend API Client
  ↓
Authorization: Bearer <token>
  ↓
Authentication Middleware
  ↓
Authenticated Request Context
```

The authenticated context includes the user and tenant information required by protected operations.

## 6. Multi-Tenant Architecture

Tenant isolation is a core security requirement.

```text
JWT
 ↓
Authenticated user
 ↓
tenantId
 ↓
Controller
 ↓
Service
 ↓
Tenant-scoped repository query
 ↓
MongoDB
```

Tenant-owned records must be filtered using the authenticated tenant context.

A client must not be able to access another tenant's records by changing a tenant ID in the request.

## 7. ERP Modules

### Finance

Handles financial functionality such as the General Ledger and related accounting operations.

### HR

Handles employee and HR workflows.

### Supply Chain

Handles procurement, inventory, vendors, and related operations.

### Projects

Handles project management and related project resources.

### Dashboard

Aggregates business information for KPI cards, charts, and analytics.

### Notifications

Handles application notifications and notification-related workflows.

### Settings

Handles tenant settings, users, roles, permissions, and integrations.

## 8. Dashboard Data Flow

The dashboard obtains business information from backend APIs.

```text
Dashboard Page
      ↓
Dashboard Service
      ↓
Dashboard API
      ↓
Dashboard Controller
      ↓
Dashboard Service
      ↓
Repositories / MongoDB
      ↓
Aggregated Dashboard Response
      ↓
KPI Cards + Charts
```

This allows dashboard values to be based on actual database records rather than permanent frontend mock values.

## 9. Error Handling

Backend errors should be handled through the application's centralized error-handling approach.

The frontend API client handles common API failures, including authentication failures, and presents appropriate UI states.

## 10. Deployment Architecture

A production deployment can use:

```text
                    Internet
                       │
                     HTTPS
                       │
                Reverse Proxy
                  /                          /                           ▼             ▼
          Frontend         Backend API
                              │
                              ▼
                           MongoDB
```

Docker Compose can be used to run the application components together where the repository's Dockerfiles and deployment configuration support it.

## 11. Design Principles

The architecture follows these principles:

- Separation of concerns
- Layered backend design
- Reusable frontend components
- Centralized API communication
- Strong TypeScript typing
- Tenant-aware data access
- Centralized authentication
- Input validation
- Consistent error handling
- Environment-based configuration
- Secure secret management

## 12. Source of Truth

This file documents the implemented architecture at a high level.

For exact implementation details, use:

- `backend/src/routes` for actual API route registration.
- `backend/src/controllers` for HTTP controller behavior.
- `backend/src/services` for business logic.
- `backend/src/repositories` for database access.
- `backend/src/models` for Mongoose schemas.
- `frontend/src/services` for frontend API communication.
- `docs/` for detailed project documentation.
