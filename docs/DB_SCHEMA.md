# Amdox ERP Database Schema

## 1. Database Technology

Amdox ERP uses MongoDB with Mongoose for the current MERN-oriented implementation.

The repository architecture separates persistence into:

```text
MongoDB
  ↓
Mongoose Models
  ↓
Repositories
  ↓
Services
  ↓
Controllers
```

## 2. Core Collections

The architecture identifies the following major data areas.

### Tenant

Represents an organization/company using the ERP.

Typical fields include:

- `companyName`
- `companyCode`
- `status`
- timestamps

Tenant identity is fundamental to multi-tenant data isolation.

### User

Represents an application user.

User data is associated with authentication and authorization.

### Role

Represents an authorization role.

### Permission

Represents an individual permission that can be assigned through the application's authorization model.

## 3. Finance

Important finance entities include:

### JournalEntry

The General Ledger journal-entry model contains information such as:

- Entry number
- Date
- Description
- Debit account
- Credit account
- Amount
- Tenant ID

### Other Finance Entities

The planned architecture also identifies:

- Chart of Accounts
- Invoice
- Payment
- Currency

Only models actually present in the current backend should be treated as implemented.

## 4. HR

The HR domain includes entities such as:

- Employee
- Leave
- Attendance
- Payroll
- Payslip

## 5. Supply Chain

The supply-chain domain can contain:

- Purchase Order
- Goods Receipt
- Inventory
- Vendor
- Forecast

## 6. Projects

The project domain can contain:

- Project
- Task
- Resource
- Budget

## 7. Dashboard and Reporting

The architecture identifies:

- Dashboard
- Widget
- Report

Dashboard APIs can aggregate information from multiple business collections rather than storing every KPI as a separate document.

## 8. Notifications

Notification-related entities include:

- Notification
- Event
- Webhook

## 9. Tenant Isolation

Every tenant-owned document should contain or be reachable through a reliable tenant association.

Repository operations should use tenant-scoped queries.

Conceptually:

```javascript
{
  tenantId: "<authenticated-tenant-id>",
  ...
}
```

A request from tenant A must never return documents belonging to tenant B.

## 10. Indexing

Indexes should be added for fields frequently used in:

- Tenant filtering
- Authentication lookups
- Unique identifiers
- Date-based queries
- Frequently queried status fields

Do not add indexes blindly. Review actual query patterns and MongoDB query plans.

## 11. Schema Changes

When changing a model:

1. Update the Mongoose schema.
2. Update TypeScript types/interfaces if applicable.
3. Update repository methods.
4. Update service logic.
5. Update controllers/API validation.
6. Update frontend types/services where necessary.
7. Update tests.
8. Update this document.

## 12. Important Note

The architecture source contains a broad target schema containing additional ERP entities. The current implementation should be verified against `backend/src/models` before claiming any specific collection or field is implemented.

The current project work uses MongoDB/Mongoose; therefore PostgreSQL/Prisma references in older architectural plans should not be treated as the active database implementation.

