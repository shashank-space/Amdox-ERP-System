# Amdox ERP Troubleshooting

## 1. Backend Does Not Start

Check:

- Node.js version.
- Dependencies installed.
- Environment file exists.
- MongoDB is running/reachable.
- Port is not already occupied.
- TypeScript/build errors.

The local backend used during development is configured around port `5000`.

## 2. MongoDB Connection Failure

Symptoms:

```text
MongoDB connection error
```

Check:

1. MongoDB is running.
2. MongoDB URI is correct.
3. Credentials are correct.
4. Network access is allowed.
5. The environment variable is actually loaded.

Do not paste database credentials into logs or issue reports.

## 3. Frontend Shows Network Error

Check:

- Backend is running.
- Frontend API base URL is correct.
- Backend port is correct.
- `/api` prefix is correct.
- CORS allows the frontend origin.
- Browser developer tools show the actual request URL.

Local development API:

```text
http://localhost:5000/api
```

## 4. User Is Redirected to Login

A common cause is a `401 Unauthorized` response.

Check:

1. Is the token present in browser storage?
2. Is the Authorization header being sent?
3. Is the token expired?
4. Does JWT verification succeed?
5. Does the decoded token contain the required user/tenant context?
6. Is authentication middleware attached to the route?
7. Is the frontend interceptor removing the token after receiving 401?

Do not disable authentication middleware as a permanent fix.

## 5. `req.user` Is Undefined

Check:

- Authentication middleware runs before the controller.
- The route actually uses the middleware.
- JWT verification succeeds.
- The middleware sets the authenticated request context.
- TypeScript request extensions match the runtime object.

The controller should not assume authenticated context exists without checking the middleware contract.

## 6. Data Is Missing From a Page

Check the complete flow:

```text
Frontend page
 ↓
Frontend service
 ↓
HTTP request
 ↓
Route
 ↓
Controller
 ↓
Service
 ↓
Repository
 ↓
MongoDB
```

Inspect the browser Network tab and backend logs.

Verify:

- Correct URL
- Correct HTTP method
- Authorization header
- Request payload
- Response status
- Response body
- Tenant ID
- MongoDB query

## 7. Dashboard Shows Zero Revenue

Check:

1. Are ledger/financial records present?
2. Are the records associated with the current tenant?
3. Does the aggregation use the correct collection/model?
4. Are debit/credit fields mapped correctly?
5. Is the amount stored as a numeric value?
6. Does the aggregation filter exclude the records?
7. Does the dashboard service transform the aggregation result correctly?

A dashboard showing zero does not necessarily mean the UI is broken; the backend aggregation may legitimately return an empty result.

## 8. Project Data Does Not Load

Check:

- Project route registration.
- Authentication middleware.
- Project controller.
- Project service.
- Project repository.
- Tenant filter.
- MongoDB collection.
- Frontend project service.
- Frontend response mapping.

## 9. TypeScript Errors

When TypeScript reports an error:

1. Read the complete error.
2. Identify the source file and line.
3. Check the actual type definition.
4. Check whether the frontend/backend type matches the API response.
5. Avoid solving the error with `any` unless justified.
6. Re-run the project's TypeScript/build command.

## 10. MUI / React UI Errors

For component typing errors:

- Check the installed MUI version.
- Check the component's current TypeScript props.
- Check whether required props such as `component` are expected.
- Prefer the installed version's API over examples for a different version.

For React effect warnings, avoid unnecessary synchronous state updates inside effects and keep effects focused on synchronization with external systems.

## 11. API Returns 404

Check:

- Route is defined.
- Route is imported.
- Route is registered in the main router.
- URL contains the correct `/api` prefix.
- HTTP method matches.
- Frontend service uses the same path.

## 12. API Returns 403

The request is authenticated but authorization failed.

Check:

- User role.
- Required permission.
- Route authorization middleware.
- Tenant membership.
- Permission configuration.

Do not remove authorization checks just to make the request succeed.

## 13. CORS Errors

Check:

- Backend CORS configuration.
- Frontend origin.
- HTTP vs HTTPS mismatch.
- Correct backend URL.
- Preflight `OPTIONS` behavior.

## 14. Changes Are Not Visible

Try:

- Restart backend after backend configuration changes.
- Restart frontend after environment configuration changes.
- Clear stale browser state when authentication data changed.
- Confirm the correct project directory is running.
- Confirm the correct branch/version is checked out.

## 15. Debugging Checklist

```text
[ ] Is the correct application running?
[ ] Is MongoDB available?
[ ] Is the API URL correct?
[ ] Does the request reach the backend?
[ ] Is authentication successful?
[ ] Is tenant context present?
[ ] Is the route registered?
[ ] Does the controller run?
[ ] Does the service run?
[ ] Does the repository query return data?
[ ] Does the API response match frontend types?
[ ] Does the UI handle the response correctly?
```

## 16. Security Reminder

When collecting logs for troubleshooting, remove:

- Passwords
- JWTs
- Authorization headers
- Database connection strings
- API keys
- Private user information

