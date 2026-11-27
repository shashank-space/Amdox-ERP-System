# Amdox ERP Testing

## 1. Testing Goals

Testing should verify:

- Authentication
- Authorization
- Tenant isolation
- Business rules
- API behavior
- Database operations
- Frontend behavior
- Dashboard aggregation
- Error handling
- Production builds

## 2. Test Layers

The architecture supports several testing levels:

```text
Unit Tests
   ↓
Integration Tests
   ↓
API/Feature Tests
   ↓
End-to-End Tests
```

## 3. Unit Testing

Unit tests should focus on isolated logic such as:

- Services
- Utility functions
- Validators
- Repository logic where practical
- Data transformation
- Business calculations

A service test should mock external dependencies where isolation is required.

## 4. Integration Testing

Integration tests should verify multiple application layers together.

Examples:

- Controller → service → repository
- Authentication → protected route
- Project API → MongoDB
- Ledger API → MongoDB
- Dashboard service → multiple repositories

## 5. Authentication Tests

Verify:

- Valid login succeeds.
- Invalid credentials fail.
- Missing token is rejected.
- Invalid/expired token is rejected.
- Protected routes cannot be accessed anonymously.
- Authenticated user context is correctly established.

## 6. Tenant Isolation Tests

This is mandatory for tenant-owned features.

Example:

```text
Tenant A creates record A
Tenant B creates record B

Tenant A requests records
→ record A is visible
→ record B is not visible
```

Repeat this verification for:

- Reads
- Updates
- Deletes
- Search/filter endpoints
- Aggregations

## 7. Finance Tests

Test at least:

- Journal entry creation.
- Journal entry retrieval.
- Tenant filtering.
- Validation of required fields.
- Invalid amount handling.
- Authorization for finance operations.

## 8. Project Tests

Test:

- Project creation.
- Project listing.
- Project update.
- Project deletion.
- Tenant isolation.
- Required-field validation.

## 9. Dashboard Tests

Dashboard tests should verify that KPI values are derived correctly from database records.

Pay special attention to:

- Empty collections.
- Zero-value aggregations.
- Date filters.
- Tenant filtering.
- Project status counts.
- Revenue aggregation.

## 10. Frontend Testing

Frontend tests should cover:

- Login flow.
- Protected routes.
- API loading states.
- Error states.
- Forms.
- Lists.
- Dashboard KPI rendering.
- Charts with empty data.
- Logout/401 behavior.

## 11. Manual Smoke Test

After a major change:

1. Start MongoDB.
2. Start backend.
3. Start frontend.
4. Login.
5. Open Dashboard.
6. Open Employees.
7. Open Finance.
8. Open Projects.
9. Create/update a safe test record.
10. Refresh the page.
11. Confirm persisted data.
12. Check browser console.
13. Check backend logs.
14. Logout.
15. Confirm protected routes require authentication.

## 12. Build Verification

Before release, run the scripts defined by the project's package files for:

- TypeScript compilation
- Linting
- Tests
- Frontend production build
- Backend production build

Do not assume a command exists unless it is defined in the relevant `package.json`.

## 13. Test Data

Use dedicated development/test data.

Never use real production credentials or sensitive employee/financial data in local test fixtures.

