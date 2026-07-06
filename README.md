# Multi-Tenant Booking & Appointment System

Full-stack SaaS booking platform scaffold with separated `frontend` and `backend` applications.

## Folder Structure

```text
Multi_Tenant_Booking_System/
  frontend/   Next.js 14 App Router, Tailwind, React Hook Form, Zod, TanStack Query, Recharts
  backend/    Node.js, Express REST API, JWT auth, PostgreSQL, Nodemailer/Resend email layer
```

## Frontend

Pages included:

- Landing page with hero image, CTA, features, pricing, testimonials, FAQ, footer, and dark/light mode.
- Auth pages: register, login, forgot password.
- Dashboard pages: overview, bookings, services, staff, availability, public booking page settings, analytics, settings.
- Public booking page: `/book/[businessSlug]` five-step booking flow.

Run:

```bash
cd frontend
cp .env.example .env.local
npm install
npm run dev
```

Open `http://localhost:3000`.

## Backend

API included:

- `POST /api/auth/register`
- `POST /api/auth/login`
- `GET /api/tenants/me`
- `GET/POST/PUT/DELETE /api/services`
- `GET/POST/PUT/DELETE /api/staff`
- `GET/POST/PATCH /api/bookings`
- `GET/POST/DELETE /api/availability`
- `GET /api/analytics/overview`
- `GET /api/analytics`
- `GET /api/public/:slug`
- `GET /api/public/:slug/slots`
- `POST /api/public/:slug/bookings`
- `GET /api/admin/overview`

Run:

```bash
cd backend
cp .env.example .env
npm install
npm run db:migrate
npm run db:seed
npm run dev
```



## Security Notes

- JWT middleware protects tenant dashboard APIs.
- Tenant isolation is enforced through `tenant_id` filters in controllers.
- Public booking has rate limiting.
- Zod validation is used for request bodies.
- Helmet, CORS, cookie parsing, rate limiting, and CSRF token endpoint are configured.

## Environment

Requires PostgreSQL and Node.js. Email defaults to console output; set `EMAIL_PROVIDER=resend` or `EMAIL_PROVIDER=sendgrid` with the matching keys for real delivery.
