# Amdox ERP Security

## 1. Security Objectives

Amdox ERP must protect:

- User accounts
- Tenant data
- Authentication tokens
- Financial information
- Employee information
- Database credentials
- External service credentials
- Application configuration

## 2. Authentication

Authentication is based on JWT-backed protected API requests.

The backend authentication middleware verifies the token before allowing protected operations.

The frontend API client attaches the authentication token to protected requests.

## 3. Authorization

Authentication answers:

> Who is the user?

Authorization answers:

> What is the user allowed to do?

Amdox ERP uses role/permission concepts for authorization.

Sensitive operations should check the authenticated user's permissions before executing.

## 4. Multi-Tenant Security

Tenant isolation is one of the most important security boundaries.

Never rely solely on a client-provided tenant ID.

Prefer:

```text
Authenticated JWT
      ↓
Authenticated tenantId
      ↓
Controller
      ↓
Service
      ↓
Repository tenant filter
```

Every tenant-owned read, update, and delete operation must be checked for tenant ownership.

## 5. Password Security

Passwords must never be stored as plaintext.

Use the project's existing password hashing implementation and never log passwords.

Do not return password hashes in normal API responses.

## 6. JWT Security

JWT secrets must be:

- Strong
- Private
- Stored outside source control
- Different between development and production

Tokens should have appropriate expiration behavior.

Never log complete JWTs.

## 7. Input Validation

All external input should be validated before business logic executes.

Validate:

- Request body
- Query parameters
- Route parameters
- Dates
- Numeric values
- IDs
- Enumerated values

Validation prevents malformed input from reaching database/business operations.

## 8. MongoDB Security

Production MongoDB should use:

- Authentication
- Restricted network access
- Least-privilege accounts
- Backups
- Monitoring
- Encryption where appropriate

## 9. CORS

Allow only trusted frontend origins in production.

Avoid broad wildcard CORS configurations for authenticated production systems.

## 10. Secrets Management

Never commit:

```text
.env
JWT secrets
MongoDB passwords
AWS keys
SMTP passwords
Third-party API keys
```

Use environment variables or a dedicated secret-management platform.

## 11. Error Messages

Production errors should not reveal:

- Stack traces
- Database connection strings
- JWT secrets
- Internal filesystem paths
- Sensitive query information

Return safe, user-facing error messages while logging diagnostic details securely on the server.

## 12. Logging

Logs should help diagnose failures without exposing sensitive information.

Do not log:

- Passwords
- Authorization headers
- Complete JWTs
- API secrets
- Database credentials

## 13. Dependency Security

Keep dependencies updated and review security advisories before upgrading major packages.

Use:

```bash
npm audit
```

where appropriate, but review the result rather than blindly applying every suggested change.

## 14. Security Checklist

- [ ] Authentication enabled on protected APIs.
- [ ] Authorization checked for privileged operations.
- [ ] Tenant isolation verified.
- [ ] Passwords hashed.
- [ ] JWT secrets stored securely.
- [ ] Environment secrets excluded from Git.
- [ ] Input validation enabled.
- [ ] Production CORS restricted.
- [ ] HTTPS enabled in production.
- [ ] Sensitive data excluded from logs.
- [ ] MongoDB access restricted.
- [ ] Backups configured.
- [ ] Dependencies reviewed regularly.

