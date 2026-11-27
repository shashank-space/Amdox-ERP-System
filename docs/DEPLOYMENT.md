# Amdox ERP Deployment

## 1. Deployment Overview

Amdox ERP contains separate frontend and backend applications and can be deployed as independent services or using containers.

A production architecture can be represented as:

```text
Internet
   ↓
HTTPS / Reverse Proxy / Load Balancer
   ├── Frontend
   └── Backend API
          ↓
       MongoDB
```

Additional infrastructure such as Redis, queues, object storage, email, monitoring, or external integrations may be added according to the enabled project features.

## 2. Production Environment Variables

Production secrets must be supplied through the deployment environment or a secure secret manager.

Never commit:

- JWT secrets
- Database credentials
- API keys
- Cloud credentials
- Email credentials
- Private certificates

## 3. Backend Deployment

A production backend deployment should:

1. Install production dependencies.
2. Build TypeScript if the project uses a compile step.
3. Set production environment variables.
4. Configure MongoDB.
5. Configure CORS for the production frontend.
6. Start the compiled/server application.
7. Enable HTTPS at the proxy/load-balancer layer.
8. Configure logging and monitoring.
9. Configure process restart behavior.

## 4. Frontend Deployment

The frontend should be built using the project's production build script.

The production build should point to the correct backend API URL.

Do not hard-code localhost URLs into a production build.

## 5. MongoDB

Production MongoDB should use:

- Authentication
- Network restrictions
- Encrypted connections where appropriate
- Automated backups
- Monitoring
- Least-privilege database users

Tenant-aware application filtering must remain enabled regardless of deployment environment.

## 6. Docker

The repository contains Docker-related configuration.

Before production deployment:

- Review `docker-compose.yml`.
- Review production Docker configuration if present.
- Confirm exposed ports.
- Confirm persistent database storage.
- Confirm environment variable handling.
- Confirm health/restart policies.
- Never bake secrets into Docker images.

## 7. Reverse Proxy

A reverse proxy can terminate TLS and forward traffic:

```text
https://erp.example.com
        ↓
Reverse Proxy
   ├── /        → Frontend
   └── /api     → Backend
```

The exact routing depends on the hosting environment.

## 8. CORS

Production CORS should allow only the required frontend origin(s).

Avoid:

```text
Access-Control-Allow-Origin: *
```

for authenticated production applications unless there is a deliberate security design supporting it.

## 9. Deployment Checklist

- [ ] Production environment variables configured.
- [ ] JWT secret replaced with a strong secret.
- [ ] MongoDB production connection configured.
- [ ] Database backups configured.
- [ ] HTTPS enabled.
- [ ] CORS restricted.
- [ ] Frontend API URL verified.
- [ ] Backend health verified.
- [ ] Authentication verified.
- [ ] Tenant isolation verified.
- [ ] Logs and monitoring configured.
- [ ] Production build completed.
- [ ] No secrets committed to Git.

