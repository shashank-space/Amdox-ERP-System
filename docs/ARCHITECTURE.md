# Amdox ERP Architecture

## 1. Overview

Amdox ERP is a full-stack, modular ERP application.

The repository separates the user interface from the API/backend:

```text
Amdox ERP
├── frontend/   React + TypeScript
├── backend/    Node.js + Express + TypeScript
├── docs/       Documentation
├── scripts/    Helper scripts
└── docker/     Container configuration
```

The project uses MongoDB with Mongoose for persistence.

## 2. Frontend Architecture

The frontend is organized around pages, reusable components, API services, state/context, hooks, types, and utilities.

Conceptually:

```text
React Page
   ↓
Feature Components
   ↓
Service Layer
   ↓
HTTP API
   ↓
Backend
```

Important frontend areas include:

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

The service layer centralizes HTTP communication. The API client is responsible for common configuration such as the backend base URL and authentication headers.

## 3. Backend Architecture

The backend uses a layered architecture:

```text
HTTP Request
     ↓
Middleware
     ↓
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

### Middleware

Middleware handles cross-cutting concerns such as:

- Authentication
- Request validation
- Error handling
- CORS
- Logging
- Tenant context
- Rate limiting where configured

### Controllers

Controllers translate HTTP requests into application operations and return HTTP responses.

Controllers should avoid containing large amounts of business logic.

### Services

Services contain business rules and coordinate repositories or other services.

Examples include:

- Authentication
- Employee management
- Ledger operations
- Project operations
- Dashboard aggregation

### Repositories

Repositories isolate database access from business logic.

A repository should provide focused data-access operations such as:

- Find by ID
- Find by tenant
- Create
- Update
- Delete
- Filter/query

### Models

Mongoose models define MongoDB document structures and validation rules.

## 4. Multi-Tenant Architecture

Tenant awareness is a core architectural requirement.

The authenticated request carries user and tenant context. Tenant-owned repository operations must be scoped to the authenticated tenant.

Conceptually:

```text
Login
  ↓
JWT / Authentication Context
  ↓
Auth Middleware
  ↓
req.user
  ├── userId
  ├── tenantId
  ├── role
  └── permissions
  ↓
Controller
  ↓
Service
  ↓
Tenant-scoped Repository Query
```

A tenant must never be able to access another tenant's records.

## 5. Authentication Flow

```text
User
 ↓
Login API
 ↓
Credential Validation
 ↓
JWT Generation
 ↓
Frontend stores authentication token
 ↓
API client adds Authorization header
 ↓
Backend authentication middleware verifies token
 ↓
Protected controller executes
```

If authentication fails, protected API requests return an unauthorized response and the frontend authentication flow can redirect the user to the login page.

## 6. Module Organization

The backend is divided into business domains.

### Finance

Responsible for financial operations such as the General Ledger and related accounting functionality.

### HR

Responsible for employees and HR-related workflows.

### Supply Chain

Responsible for procurement, inventory, vendors, and related operations.

### Projects

Responsible for project records and project-management workflows.

### Dashboard

Provides aggregated business information for the frontend dashboard.

### Notifications

Provides notification-related application functionality.

### Settings

Contains tenant, user, role, permission, and integration configuration areas.

## 7. Dashboard Data Flow

The dashboard is not intended to rely only on hard-coded frontend values.

A typical dashboard flow is:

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
Repositories / MongoDB Aggregations
    ↓
Aggregated KPI response
    ↓
Charts and KPI cards
```

Typical dashboard information includes employee counts, project information, revenue-related values, inventory information, and visual analytics.

## 8. Error Handling

The backend should use centralized error handling rather than duplicating response logic across every controller.

A failure should be converted into an appropriate HTTP status and a consistent API response.

The frontend API client should handle common authentication failures and display user-friendly error states.

## 9. Extensibility

The architecture is designed so that a new module can follow the same pattern:

```text
model
repository
service
controller
route
frontend service
frontend components/pages
types
tests
documentation
```

This reduces coupling and makes future ERP modules easier to maintain.

