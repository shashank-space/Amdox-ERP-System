# Amdox ERP

Amdox ERP is a full-stack Enterprise Resource Planning application designed to manage core business operations through a modular web application.

The project is organized as a React/TypeScript frontend and a Node.js/Express/TypeScript backend with MongoDB/Mongoose for data persistence.

---

## Features

### Authentication & Authorization

- User login and authentication
- JWT-based protected API requests
- Role and permission based access
- Tenant-aware authentication context
- Protected frontend routes
- Automatic handling of unauthorized API responses

### Dashboard

- Executive dashboard
- KPI cards
- Employee analytics
- Project analytics
- Revenue-related analytics
- Inventory information
- Charts and visual reporting

### Human Resources

- Employee management
- Employee listing and forms
- Attendance management
- Leave management
- Payroll-related functionality

### Finance

- General Ledger
- Journal entries
- Debit and credit accounting information
- Tenant-scoped financial records
- Finance reporting foundation

### Projects

- Project creation and management
- Project listing
- Project details
- Project-related planning functionality
- Project analytics

### Supply Chain

- Inventory management
- Purchase/procurement functionality
- Vendor management
- Supply-chain data management

### Reports & Settings

- Reporting foundation
- Tenant settings
- User management
- Roles and permissions
- Integration settings

---

## Technology Stack

### Frontend

- React
- TypeScript
- Vite
- Material UI
- Axios
- Redux Toolkit / application state management
- Recharts

### Backend

- Node.js
- Express
- TypeScript
- MongoDB
- Mongoose
- JWT
- bcrypt
- Zod / request validation

### Development & Deployment

- Git
- Docker / Docker Compose
- npm
- Environment-based configuration

---

## Project Structure

```text
amdox-erp/
│
├── frontend/                 # React + TypeScript frontend
│
├── backend/                  # Node.js + Express + TypeScript backend
│
├── docker/                   # Docker-related configuration
│
├── docs/                     # Project documentation
│   ├── ARCHITECTURE.md
│   ├── API_DOCUMENTATION.md
│   ├── SETUP.md
│   ├── DEPLOYMENT.md
│   ├── DB_SCHEMA.md
│   ├── SECURITY.md
│   ├── TESTING.md
│   └── TROUBLESHOOTING.md
│
├── scripts/                  # Project helper scripts
│
├── .github/                  # GitHub configuration/workflows
│
├── .env.example              # Environment variable template
├── docker-compose.yml        # Development Docker configuration
├── docker-compose.prod.yml   # Production Docker configuration
├── CONTRIBUTING.md           # Contribution guidelines
├── CHANGELOG.md              # Project change history
├── ARCHITECTURE.md           # Root architecture overview
├── LICENSE
└── README.md
```

---

## Backend Architecture

The backend follows a layered architecture:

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

### Backend responsibilities

- Middleware handles authentication, validation, CORS, errors and other cross-cutting concerns.
- Controllers handle HTTP requests and responses.
- Services contain business logic.
- Repositories handle database access.
- Models define MongoDB/Mongoose schemas.
- Validators handle request validation.
- Configuration modules handle environment and infrastructure configuration.

---

## Frontend Architecture

The frontend follows a component and service based architecture:

```text
Page
  ↓
Feature Component
  ↓
Frontend Service
  ↓
Axios API Client
  ↓
Backend API
```

The frontend contains reusable components, pages, services, hooks, application state, types, utilities and charts.

---

## Multi-Tenant Architecture

Tenant isolation is a core part of the application.

The authenticated request contains the tenant context used by protected backend operations.

```text
User Login
    ↓
JWT
    ↓
Authentication Middleware
    ↓
Authenticated User
    ↓
tenantId
    ↓
Controller
    ↓
Service
    ↓
Tenant-Scoped Repository Query
    ↓
MongoDB
```

Tenant-owned data must always be accessed using the authenticated tenant context.

A user from one tenant must not be able to read, update or delete data belonging to another tenant.

---

## Authentication Flow

```text
User
 ↓
Login Page
 ↓
Login API
 ↓
Credential Validation
 ↓
JWT Token
 ↓
Frontend API Client
 ↓
Authorization: Bearer <token>
 ↓
Backend Authentication Middleware
 ↓
Protected API
```

If a protected request returns `401 Unauthorized`, the frontend authentication flow handles the session accordingly.

---

## Local Development

### Requirements

Install the following before starting development:

- Node.js
- npm
- MongoDB
- Git

Docker can also be used when Docker is installed and the repository's Docker configuration is being used.

### Clone

```bash
git clone <repository-url>
cd amdox-erp
```

### Install dependencies

If dependencies are managed from the root:

```bash
npm install
```

If frontend and backend have separate package files:

```bash
cd backend
npm install

cd ../frontend
npm install
```

Use the `package.json` files in the repository as the authority for the exact available scripts.

---

## Environment Variables

Copy the environment template:

```text
.env.example → .env
```

The environment configuration includes values such as:

```text
NODE_ENV
PORT
MONGODB_URI
JWT_SECRET
JWT_EXPIRES_IN
FRONTEND_URL
CORS_ORIGIN
```

Optional integrations may require additional environment variables.

### Important

Never commit:

```text
.env
JWT secrets
MongoDB passwords
AWS credentials
API keys
SMTP passwords
```

---

## Backend

The development backend used during project development runs on:

```text
http://localhost:5000
```

The API base URL is:

```text
http://localhost:5000/api
```

Start the backend using the development script defined in `backend/package.json`.

---

## Frontend

Start the frontend using the development script defined in `frontend/package.json`.

The development server will display the local frontend URL in the terminal.

After both applications are running:

1. Open the frontend.
2. Login with a valid development account.
3. Open the dashboard.
4. Test the protected modules.
5. Verify API requests in the browser Network tab.

---

## Database

Amdox ERP uses MongoDB with Mongoose.

The backend connects to MongoDB using the configured `MONGODB_URI`.

Typical development flow:

```text
MongoDB
   ↓
Backend
   ↓
REST API
   ↓
Frontend
```

Database-related configuration should be stored in environment variables rather than source code.

---

## API

The backend exposes REST-style APIs under the `/api` prefix.

Main API areas include:

| Module | Purpose |
|---|---|
| Auth | Authentication |
| Users | User management |
| Tenants | Tenant/company management |
| Finance | Ledger and financial operations |
| HR | Employee and HR operations |
| Supply Chain | Inventory, procurement and vendors |
| Projects | Project management |
| Dashboard | Aggregated business analytics |
| Notifications | Application notifications |
| Settings | Roles, permissions and configuration |

For detailed API information, see:

`docs/API_DOCUMENTATION.md`

The actual route implementation in `backend/src/routes` is the source of truth for exact endpoint paths.

---

## Security

Security considerations include:

- JWT authentication
- Password hashing
- Role/permission authorization
- Tenant isolation
- Request validation
- Protected API routes
- Restricted production CORS
- Environment-based secrets
- MongoDB access controls
- Safe error handling

See:

`docs/SECURITY.md`

---

## Testing

The project documentation covers:

- Unit testing
- Integration testing
- Authentication testing
- Tenant-isolation testing
- Finance testing
- Project testing
- Dashboard testing
- Frontend testing
- Manual smoke testing
- Production build verification

See:

`docs/TESTING.md`

Run only commands that are actually defined in the project's current `package.json` files.

---

## Docker

Development Docker configuration is available through:

```text
docker-compose.yml
```

Production-oriented configuration is available through:

```text
docker-compose.prod.yml
```

Before production use, verify that the frontend and backend Dockerfiles, environment variables, ports, health checks and persistence settings match the deployment environment.

---

## Documentation

Detailed documentation is available in the `docs/` directory:

| Document | Description |
|---|---|
| `ARCHITECTURE.md` | Application architecture |
| `API_DOCUMENTATION.md` | API overview and conventions |
| `SETUP.md` | Local development setup |
| `DEPLOYMENT.md` | Deployment guidance |
| `DB_SCHEMA.md` | Database and model documentation |
| `SECURITY.md` | Security practices |
| `TESTING.md` | Testing strategy |
| `TROUBLESHOOTING.md` | Common problems and solutions |

Additional repository documentation:

- `CONTRIBUTING.md`
- `CHANGELOG.md`

---

## Troubleshooting

### Backend cannot connect to MongoDB

Check:

1. MongoDB is running.
2. `MONGODB_URI` is correct.
3. Database credentials are correct if authentication is enabled.
4. Network access is available.
5. The environment file is loaded.

### Frontend cannot reach the API

Check:

1. Backend is running.
2. API URL is correct.
3. Backend is listening on port `5000`.
4. `/api` is included in the API base path.
5. CORS configuration allows the frontend origin.

### Redirected to login

Check:

1. Authentication token exists.
2. Authorization header is being sent.
3. JWT has not expired.
4. Backend JWT verification succeeds.
5. Authentication middleware establishes the user and tenant context.
6. The API is not returning `401 Unauthorized`.

For more troubleshooting information, see:

`docs/TROUBLESHOOTING.md`

---

## Development Workflow

Recommended workflow:

```text
Create / update feature
        ↓
Frontend + Backend changes
        ↓
Validate TypeScript
        ↓
Run relevant tests
        ↓
Test API
        ↓
Test UI
        ↓
Verify authentication
        ↓
Verify tenant isolation
        ↓
Build application
        ↓
Commit changes
```

---

## Contribution

Please read:

`CONTRIBUTING.md`

before submitting changes.

Contributors should:

- Keep changes focused.
- Follow the existing architecture.
- Preserve tenant isolation.
- Avoid committing secrets.
- Update documentation when behavior changes.
- Test affected functionality.

---

## Changelog

Project changes are tracked in:

`CHANGELOG.md`

Use clear release/change categories such as:

- Added
- Changed
- Fixed
- Security
- Deprecated
- Removed
- Documentation

---

## License

See the `LICENSE` file in the repository for licensing information.

---

## Project Status

Amdox ERP has been developed as a modular ERP application with authentication, tenant-aware backend architecture, dashboard analytics, finance, HR, projects, supply-chain functionality, frontend services/components, and supporting documentation.

The repository documentation describes the architecture and implementation boundaries. For exact implementation details, always use the current source code as the final authority.