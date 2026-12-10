# MediCore ERP

Multi-tenant healthcare ERP for clinics and hospitals. One organization never sees another organization's patients, stock, or invoices. Eight roles see a different slice of the same hospital.

MediCore is a portfolio and pitch product: Next.js, TypeScript, MongoDB, and Auth.js, structured so a client engagement can grow one module at a time.

## Product preview

Screenshots of the seeded Northbridge demo belong in `docs/screenshots/`. Until those captures are dropped in, this is the map of the product:

| Placeholder | Screen |
| --- | --- |
| `docs/screenshots/landing.png` | Public pitch: modules, roles, pricing tiers |
| `docs/screenshots/dashboard.png` | Role-aware KPIs, schedule, revenue, stock |
| `docs/screenshots/patients.png` | Patient directory and chart (allergies, vitals, notes, prescriptions) |
| `docs/screenshots/schedule.png` | Week calendar, statuses, doctor availability |
| `docs/screenshots/billing.png` | Invoice lines, payments, insurance claim status |
| `docs/screenshots/pharmacy.png` | Inventory, low-stock alerts, dispense queue |
| `docs/screenshots/lab.png` | Test catalog, orders, result entry |

## Features

- Organizations and onboarding. Register a clinic or hospital and become its admin.
- Users and roles: Super Admin, Org Admin, Doctor, Nurse, Receptionist, Pharmacist, Lab Technician, Accountant.
- Patients and the chart: demographics, allergies, history, vitals, SOAP notes, prescriptions.
- Appointments: weekly calendar, statuses, doctor availability, overlap checks.
- Billing: invoice lines, payments, balances, insurance claims.
- Pharmacy: medicines, suppliers, stock adjustments, low-stock alerts, dispensing that decrements inventory.
- Laboratory: test catalog, orders, result entry.
- Staff: directory, departments, weekly roster.
- Analytics dashboard tuned to the signed-in role.
- Audit log of the important writes.
- Marketing site with placeholder pricing, light and dark mode, and an app shell whose navigation follows the role.

## Stack

- Next.js (App Router) and TypeScript strict
- MongoDB via Mongoose
- Auth.js v5 credentials, JWT sessions, bcrypt passwords
- Tailwind CSS and shadcn/ui
- Zod, React Hook Form, TanStack Table, Recharts
- Deploys on Vercel with no custom server

The module map and tenancy rules are in [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md).

## Local setup

Requirements: Node.js 22+, a MongoDB database.

```bash
cp .env.example .env
# set MONGODB_URI and AUTH_SECRET (openssl rand -base64 32)
npm install
npm run seed
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Demo credentials

Password for every demo account: `Demo#2026`

| Person | Role | Email | Organization |
| --- | --- | --- | --- |
| Rafay | Super Admin | superadmin@northbridge.demo | Northbridge General Hospital |
| Elena Vasquez | Org Admin | admin@northbridge.demo | Northbridge General Hospital |
| Dr. Amira Shah | Doctor | doctor@northbridge.demo | Northbridge General Hospital |
| Dr. Jonah Blake | Doctor | doctor.blake@northbridge.demo | Northbridge General Hospital |
| Priya Nair | Nurse | nurse@northbridge.demo | Northbridge General Hospital |
| Luis Ortega | Receptionist | reception@northbridge.demo | Northbridge General Hospital |
| Hannah Cho | Pharmacist | pharmacy@northbridge.demo | Northbridge General Hospital |
| Samuel Okonkwo | Lab Technician | lab@northbridge.demo | Northbridge General Hospital |
| Grace Adeyemi | Accountant | accounts@northbridge.demo | Northbridge General Hospital |
| Maya Chen | Org Admin | admin@harborview.demo | Harborview Family Clinic |

Harborview has its own patient. Sign in there after Northbridge to confirm the charts do not cross over. `npm run seed` is safe to re-run: it replaces only these two demo organizations.

## Environment variables

| Variable | Required | Purpose |
| --- | --- | --- |
| `MONGODB_URI` | Yes | MongoDB connection string. The database name can be in the path. |
| `AUTH_SECRET` | Yes | Signs the Auth.js session cookie. Use a long random value. |
| `AUTH_URL` | Yes in production | Public origin, for example `https://medicore.example.com`. |
| `AUTH_TRUST_HOST` | Yes on Vercel | Set to `true` so Auth.js trusts the platform host header. |

Copy `.env.example` as the checklist. Do not commit a real `.env`.

## Scripts

| Command | What it does |
| --- | --- |
| `npm run dev` | Next.js dev server |
| `npm run build` | Production build |
| `npm run lint` | ESLint |
| `npm run typecheck` | `tsc --noEmit` |
| `npm run seed` | Load or refresh the demo organizations |
| `npm run format` | Prettier |

## Deploy on Vercel

1. Import the repository. Framework preset: Next.js. No custom server.
2. Set `MONGODB_URI`, `AUTH_SECRET`, `AUTH_URL`, and `AUTH_TRUST_HOST=true` for Production (and Preview, if previews should sign in).
3. Deploy. The build does not need to reach MongoDB.
4. Run `npm run seed` from a machine that can reach the same database, or point `MONGODB_URI` at Atlas and seed once.

MongoDB Atlas should allow the Vercel egress IPs, or use `0.0.0.0/0` only for a demo cluster.

## Not in this MVP

Password reset, email, file uploads, HL7/FHIR, a live clearinghouse, and multi-document transactions. Dispensing checks stock before it writes; a replica set can wrap that sequence in a transaction later. Details are in the architecture doc.
