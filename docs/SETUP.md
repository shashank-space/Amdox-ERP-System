# Amdox ERP Local Setup

## 1. Prerequisites

Install:

- Node.js
- npm
- MongoDB
- Git

Docker can be used if the repository's Docker configuration is enabled and Docker is installed locally.

## 2. Clone the Repository

```bash
git clone <repository-url>
cd amdox-erp
```

## 3. Install Dependencies

If the root package manages the project:

```bash
npm install
```

If frontend and backend have separate package files, install dependencies in each directory:

```bash
cd backend
npm install

cd ../frontend
npm install
```

Use the package files in the repository as the final authority for the exact scripts and dependency versions.

## 4. Environment Configuration

Create the required environment file from the supplied example:

```text
.env.example → .env
```

Do not commit the resulting `.env` file.

Typical configuration categories include:

- MongoDB connection
- JWT secret
- Server port
- Frontend/API URL
- CORS configuration
- Optional external integrations

The exact environment variables must match the current backend/frontend configuration files.

## 5. Database

Start MongoDB locally or configure the application to connect to the MongoDB instance used by the development environment.

The backend should establish the MongoDB connection before serving application requests.

## 6. Start the Backend

From the backend directory, use the development script defined in `backend/package.json`.

The development backend used during the current project work runs on:

```text
http://localhost:5000
```

The API base path is:

```text
http://localhost:5000/api
```

## 7. Start the Frontend

From the frontend directory, use the development script defined in `frontend/package.json`.

Open the local frontend URL printed by the development server.

## 8. Authentication Verification

After starting both applications:

1. Open the login page.
2. Sign in with a valid development user.
3. Confirm that a token is issued.
4. Open a protected module.
5. Confirm the browser sends the Authorization header.
6. Confirm the backend authenticates the request.
7. Confirm tenant-aware data is returned.

## 9. Common Development Workflow

```text
Start MongoDB
    ↓
Start backend
    ↓
Start frontend
    ↓
Login
    ↓
Test Dashboard
    ↓
Test module APIs
    ↓
Check browser console and backend logs
```

## 10. Before Committing

Run the project's available:

- TypeScript checks
- Lint checks
- Unit/integration tests
- Production builds

The exact command names are defined by the current package scripts.

