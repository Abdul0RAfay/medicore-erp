# MediCore architecture

MediCore is a multi-tenant healthcare ERP. One Next.js app serves the marketing site and the authenticated product. Every clinical and operational record belongs to exactly one organization, and the signed-in user's organization is the only scope a query is allowed to use.

## Request path

```mermaid
flowchart LR
  Browser --> Proxy
  Proxy --> Routes
  Routes --> Actions
  Routes --> Screens
  Screens --> Services
  Actions --> Services
  Services --> RBAC
  Services --> Models
  Models --> MongoDB
  Services --> Audit
```

1. `src/proxy.ts` reads the Auth.js JWT and redirects anonymous users away from the app. It also redirects a role away from a route that role cannot open. This is an optimistic check. It is not the security boundary.
2. Server screens call `requirePermission`, which loads the user and organization from MongoDB on every request (`React.cache` dedupes that lookup within the request). A deactivated user or suspended organization is signed out of the data layer even if the JWT is still valid.
3. Server actions parse input with Zod, then call the same services.
4. Services receive an `Actor` and filter every query with `organizationId`. Client payloads never choose the tenant.
5. Mutations append an audit event in the same organization.

## Module layout

```text
src/
  app/                  routes, proxy-adjacent handlers, marketing and app shells
  modules/<feature>/
    models/             Mongoose schemas
    schemas/            Zod input contracts shared with forms
    services/           business rules and tenant-scoped queries
    actions/            "use server" adapters
    components/         feature UI
  lib/                  db, auth, actor, errors, formatting
  config/               RBAC map, navigation, demo accounts
  components/           shared UI and shell
```

UI does not import Mongoose. Services do not render JSX. Actions do not embed query logic.

## Tenancy

```mermaid
flowchart TB
  subgraph platform [Platform]
    SuperAdmin[Super Admin]
  end
  subgraph northbridge [Northbridge General]
    PatientsA[Patients]
    BillingA[Invoices]
  end
  subgraph harborview [Harborview Clinic]
    PatientsB[Patients]
    BillingB[Invoices]
  end
  SuperAdmin --> northbridge
  SuperAdmin -. platform list only .-> harborview
  PatientsA --- BillingA
  PatientsB --- BillingB
```

`organizationId` is required on tenant-owned collections and indexed, usually together with a natural key (`mrn`, `sku`, `invoiceNumber`). The super admin can list organizations. Opening patients, invoices, or stock still uses the organization on their own user record. Harborview exists in the seed so a second login cannot see Northbridge charts.

## Roles

The permission map lives in `src/config/rbac.ts`. Navigation and the proxy read the same map. Services call `assertCan` again before they touch data.

| Role | Primary surfaces |
| --- | --- |
| Super Admin | Everything in the tenant, plus the cross-tenant list |
| Org Admin | Organization profile, users, and every operational module |
| Doctor | Charts, prescriptions, orders, own schedule and availability |
| Nurse | Charts, vitals, notes, appointment status |
| Receptionist | Registration, booking, payments |
| Pharmacist | Inventory, suppliers, dispensing |
| Lab Technician | Catalog and result entry |
| Accountant | Invoices, claims, revenue dashboard |

## Auth

Auth.js v5 credentials provider, JWT sessions (required for credentials). Passwords are bcrypt hashes. `AUTH_SECRET` signs the cookie. The browser login posts to `/api/auth/*`. Registration creates an organization and an org admin, then signs that person in.

The session cookie name follows `AUTH_URL`. An `https` origin uses `__Secure-authjs.session-token`, and that name is also the JWT salt. An `http` origin uses `authjs.session-token`. The proxy reads whichever of those cookies is present, so route protection matches the session route handler in local HTTP and in production HTTPS.

Role changes apply on the next request because `getActor` re-reads the user. The JWT is only a hint for the proxy.

## Data model

Embedded arrays are used only where the child set is bounded and always loaded with the parent: invoice lines, prescription lines, lab-order tests. Clinical events that grow without a ceiling — allergies, history, vitals, notes, payments, stock movements, audit entries — are their own collections. That avoids an unbounded array inside a patient document.

Dispensing checks stock, decrements it, writes a movement and a dispense row, then marks the prescription dispensed. A production replica set should wrap that sequence in a transaction. The local standalone MongoDB used for development cannot, so the service performs the steps in order after a pre-check.

## Caching

Next.js Cache Components are enabled. Authenticated screens sit behind `<Suspense>` and `getActor` waits for `connection()`, so patient data is not prerendered into a shared static shell. Marketing pages do not read the session or the database.

## Errors

Services throw `AppError` with a stable code (`VALIDATION`, `FORBIDDEN`, `NOT_FOUND`, `CONFLICT`). Actions catch it and return `{ ok: false, error }`. Screens turn `NOT_FOUND` into the not-found page. Unexpected errors are logged and shown as a generic message.

## What this MVP does not do

- Password reset, email delivery, or MFA
- File uploads and document imaging
- HL7 / FHIR interfaces
- A real-time clearinghouse for insurance
- Multi-document transactions (needs a replica set)
- Pagination beyond the most recent few hundred rows
