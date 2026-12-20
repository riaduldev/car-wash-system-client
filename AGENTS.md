<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

# Car Wash System

Single source of truth for the whole project (Next.js client + Express
server). This file lives in the client repo because that is the workspace
root; the server repo is a sibling folder (`../car-wash-system-server`).

## Project overview

A car wash booking system with three roles. Customers browse services,
book a wash, and pay online. Branch managers run their branch. Admins
manage the whole system.

- **Frontend**: `car-wash-system-client` (this repo)
- **Backend**: `car-wash-system-server` (sibling repo, Express API)

## Current architecture

```
car-wash/                        (parent folder, both repos side by side)
├── car-wash-system-client/      Next.js 16 App Router
│   ├── src/app/
│   │   ├── (auth)/              login + register (split-screen layout)
│   │   ├── (dashboard)/         dashboard shell (sidebar + topbar)
│   │   │   └── dashboard/       /dashboard entry + user, branchManager, admin
│   │   ├── (root)/              public site layout (Header + Navbar)
│   │   └── api/auth/[...all]/   Better Auth handler
│   ├── src/components/
│   │   ├── auth/                forms, Google button, success toast
│   │   ├── dashboard/shared/    sidebar, topbar, overview, section shell
│   │   └── ui/                  shadcn primitives (+ shared Header/Navbar)
│   ├── src/lib/                 auth, auth-client, roles, dashboard config
│   └── types/                  shared form types
└── car-wash-system-server/     Express 5 API
    ├── src/
    │   ├── config/             env.js (env vars), db.js (Mongo connection)
    │   ├── middleware/         error.middleware.js (404 + error handler)
    │   ├── modules/            feature modules (services/ now; users, bookings later)
    │   ├── utils/              response.js helpers, api-error.js (ApiError)
    │   └── index.js            entry: app setup, routes, startup
    ├── .env                    MONGO_DB_URI, PORT, CLIENT_ORIGIN
    └── .env.example            variable names with placeholder values
```

The backend is small ESM JavaScript: one module folder per feature, a
shared response helper, and a central error handler. Keep it that way:
no TypeScript, no ORM, no repository/service layers unless there is a
real need.

## Stack

### Frontend
- Next.js 16 (App Router, Turbopack, `cacheComponents`, React Compiler)
- TypeScript, React 19
- Tailwind CSS v4 (no `tailwind.config.*`; theme tokens in `src/app/globals.css`)
- shadcn/ui (Base UI primitives, not Radix)
- Better Auth (email/password + Google) with the MongoDB adapter
- lucide-react icons

### Backend
- Express 5 (ESM, `"type": "module"`)
- MongoDB native driver (same database as the client: `car-wash-system`)
- `dotenv`, `cors`
- JWT verification middleware (to be added with `jose`)
- Stripe (to be added for payments)

## Authentication flow

1. Users register/login on the Next.js client (`/login`, `/register`) or
   with Google.
2. Better Auth stores users/sessions in MongoDB (`user`, `session`,
   `account`, `verification` collections) and exposes
   `/api/auth/[...all]` in the client.
3. The client will enable the Better Auth **JWT plugin** to issue an
   access token (JWKS at `/api/auth/jwks`). Do not replace Better Auth.
4. The frontend sends `Authorization: Bearer <token>` to Express.
5. Express verifies the token signature (JWKS from the Better Auth URL)
   and then loads the user's role from MongoDB. Never trust a role sent
   in the request body.

## Authorization flow

- Frontend: `src/lib/dashboard-session.ts` (`requireDashboardUser`,
  `requireDashboardRole`) guards server components; each role only sees
  its own dashboard.
- Backend (planned, required): reusable middleware
  - `verifyToken` — validates the JWT, sets `req.user = { id, email }`
  - `requireRole(...roles)` — checks `req.user.role`, returns 403
- Role checks must run on the backend for every protected route.
- Branch managers are scoped to their own branch: services and bookings
  are filtered by the branch stored on the user document
  (`user.branch`) or by `createdBy` for services.

## User roles

| Requirement name | Stored value (Better Auth) | Label | Dashboard |
| --- | --- | --- | --- |
| user | `user` | Customer | `/dashboard/user` |
| branch_manager | `branchManager` | Branch Manager | `/dashboard/branchManager` |
| admin | `admin` | Admin | `/dashboard/admin` |

The role lives on the Better Auth `user` document (`src/lib/auth.ts`,
`input: false` so clients cannot self-assign). The course spec says
`branch_manager`; the codebase uses `branchManager`. Keep `branchManager`
as the stored value and normalise the alias at the backend boundary
(`branch_manager` -> `branchManager`) if the API docs require it.

## Database collections

Same MongoDB database (`car-wash-system`) for both apps.

Better Auth (managed by the adapter, do not hand-write):
- `user` (includes `role`, and `branch` for branch managers)
- `session`
- `account`
- `verification`

Application (Express):
- `services` — car wash services (see fields below)
- `bookings` — bookings + payment info
- `users`, `cars`, `orders` — legacy collections from early scaffolding;
  unused. Read users from Better Auth's `user` collection instead.

Branches are **hardcoded**, no collection: `Dhaka`, `Chittagong`,
`Khulna`, `Sylhet` (single constant list, shared by both apps).

### Service document (simple)
`name, branch, image, description, price, duration, features[],
slots[] (optional), createdBy, createdAt, updatedAt`

### Booking document (simple)
`userId, serviceId, branch, bookingDate, slot (optional),
paymentStatus, stripeSessionId, stripePaymentIntentId,
bookingStatus, createdAt, updatedAt`

## API modules

Existing:
- Client `GET/POST /api/auth/[...all]` — Better Auth
- Server `GET /` — health check: `{ success, message, data }`
- Server `GET /services` — public list from `modules/services/services.routes.js`
  (no auth yet; resource routes stay at the root, no `/api` prefix)

The API uses one response shape everywhere:
`{ success: true, message, data }` for success and
`{ success: false, message }` for errors (see `src/utils/response.js`).

Planned (Express):
- `GET /api/auth/jwks` is served by Better Auth (client), not Express.
- Services: list/filter by branch (public), details (public),
  create/update/delete (branch manager of that branch, admin)
- Bookings: create (user), list own (user), list branch
  (branch manager), list all (admin)
- Payments: create Stripe Checkout session + webhook
- Users (admin): list users, update role

## Environment variables

Names only — values live in each repo's `.env` (gitignored).

Client (`.env`):
- `BETTER_AUTH_SECRET`, `BETTER_AUTH_URL`
- `MONGO_DB_URI`
- `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET`
- `NEXT_PUBLIC_API_URL` (Express origin, defaults to `http://localhost:5000`)

Server (`.env`):
- `MONGO_DB_URI`, `PORT`, `CLIENT_ORIGIN` (CORS)
- `BETTER_AUTH_URL` (JWKS + issuer)
- `STRIPE_SECRET_KEY`, `STRIPE_WEBHOOK_SECRET` (from `stripe listen`)

`.env.example` in each repo lists the variable names with placeholder
values; real secrets stay only in `.env`.

## Commands

Client (npm, `package-lock.json`):
- `npm run dev`, `npm run build`, `npm run start`
- `npm run lint` (bare `eslint`, flat config `eslint.config.mjs`)
- `npx tsc --noEmit` for types (no `typecheck` script)
- No test runner configured.

Server:
- `npm run dev` (`node --watch src/index.js`) or `npm start`
- Runs on `http://localhost:5000` by default.

## Frontend conventions

- `@/*` maps to `src/*` (`tsconfig.json`).
- shadcn components are Base UI based: use `nativeButton={false}` +
  `render={<Link />}`, never `asChild`; `DropdownMenuLabel` must be
  inside `DropdownMenuGroup`.
- Route props use generated helpers (`LayoutProps<"/">`, `PageProps<...>`);
  `.next/types` and `next-env.d.ts` are generated.
- `next.config.ts` keeps `partialPrefetching: false` (fixes duplicated
  Header/Navbar segments in dev); `cacheComponents` and `reactCompiler`
  stay on. Runtime APIs (`headers()`, `cookies()`) must sit inside
  `<Suspense>`.
- Tailwind v4 through `@tailwindcss/turbopack`: add theme tokens to
  `src/app/globals.css` (`@theme inline`), not a JS config.
- Local Next.js docs: `node_modules/next/dist/docs/`.

## Current implementation status

### Completed
- Better Auth setup: email/password + Google login, MongoDB adapter
- Register/login pages with validation and success toasts
- Role field on the user document (`user | branchManager | admin`)
- Responsive Header + Navbar on the public site
- Role-based dashboard shell (sidebar, topbar, overview, section pages)
  with server-side guards and per-role URL space
- `/dashboard` entry redirects to the signed-in user's dashboard
- Responsive custom 404 page
- Express foundation: `src/` structure, env config, reusable Mongo
  connection (`connectDB`/`getDB`), CORS restricted to `CLIENT_ORIGIN`,
  JSON parsing, central 404 + error handler, shared response helpers,
  `services` module with `GET /services`
- Branch manager services page: server-side GET + role guard, shadcn
  table of the manager's own services, "Add service" shadcn dialog with
  validation, create via a server action (`src/lib/api` for GET,
  `src/lib/actions` for mutations)
- Public services pages: `/services` (responsive cards, branch
  filtering via `?branch=`) and `/services/[id]` (details + Book now
  button)
- Booking page `/booking/[id]`: service summary, user info (or a login
  prompt when signed out), price and a Pay Now button. Book now links
  here.
- Express payments module: `POST /payments/create-checkout-session`
  creates a pending booking + a Stripe Checkout session and returns the
  checkout URL (Stripe session id stored on the booking; the signed-in
  user's email is prefilled on the Stripe page; one pending/paid booking
  per user + service - duplicates get a 409)
- `POST /payments/webhook`: verifies the Stripe signature with the raw
  body and marks the booking paid/confirmed (or cancelled when expired)
- Client Stripe flow: Pay Now starts a checkout session and redirects to
  Stripe; `/booking/success` and `/booking/cancel` pages
- JWT auth between client and Express: Better Auth JWT plugin (JWKS),
  `verifyToken` (signature + user loaded from MongoDB) and `requireRole`
  middleware; `POST /services` and `/payments` are protected and the
  client gets its token through the `lib/api/auth-token.ts` helper
- Bookings: `GET /bookings` (user = own, branchManager = own branch,
  admin = all) and `GET /bookings/session/:sessionId`; shared dashboard
  bookings table for all three roles
- Payment return flow: `POST /payments/verify-session` (success page)
  syncs the booking with Stripe, `POST /payments/cancel-session` (cancel
  page) marks it cancelled - so a paid booking never stays pending
- Admin user management: `GET /users` and `PATCH /users/:id/role`
  (admin only, role + branch rules, self-change blocked) and the admin
  users page with role badges, summary counts and a change-role dialog

### Pending
- Service CRUD API with branch-manager scoping (update/delete)
- Real dashboard pages (currently placeholders)
- Public pages `/about`, `/compare` (linked in the navbar but not
  created yet -> 404). `/services`, `/services/[id]` and
  `/booking/[id]` exist. The navbar's Book Now still points to
  `/booking` (no page) - it should point to `/services`.
- Persist the registration phone number (`phone` additional field)

## Roadmap (recommended order)

1. **Decisions** (quick): confirm role spelling + JWT plugin approach.
2. **Backend foundation**: `jose` install, `verifyToken`, `requireRole`,
   JWKS fetch from `BETTER_AUTH_URL`, restricted CORS, `user.branch`
   field, role read from MongoDB.
3. **Client token**: enable the Better Auth JWT plugin (with
   `definePayload` including `role`), add a small API helper that sends
   `Authorization: Bearer ...`.
4. **Services**: Express CRUD + branch scoping, then the public service
   list/filter/details UI and the manager service forms.
5. **Bookings**: create/list endpoints with role scoping, then user and
   manager booking pages.
6. **Payments**: Stripe Checkout session + webhook, payment status on
   bookings.
7. **Admin**: users list + role update, all services/bookings views.
8. **Polish**: replace dashboard placeholders with real data, cleanup,
   final end-to-end test of all three roles.

## Implementation decisions

- Keep Better Auth as the only auth system (no custom JWT issuer).
- Verify JWT signatures on the backend; roles are read from the database
  after verification, never from the frontend payload.
- Role naming: `branchManager` is canonical in code; `branch_manager`
  is only an API/requirements alias.
- Branches are a hardcoded constant (Dhaka, Chittagong, Khulna, Sylhet).
- Keep service/booking documents flat and simple; no aggregation-heavy
  abstractions.
- One dashboard shell component reused by all three roles; per-role URL
  space and menu come from `src/lib/dashboard-navigation.ts`.
- Stripe: use Checkout Sessions (redirect flow) instead of embedding
  Stripe.js, to keep the frontend simple.
- One response shape for every endpoint: `{ success, message, data }`
  (success) and `{ success, message }` (error).
- Express routes are mounted at the root by resource name (`/services`,
  later `/bookings`, `/users`), with no `/api` prefix.
- Backend module folders are created only when their feature starts;
  each module keeps its routes in one small file until it grows.
- Frontend data access: GET calls in `src/lib/api/*` (used by server
  components), mutations in `src/lib/actions/*` as server actions.
  Ownership fields (`createdBy`) are set from the session, never from
  the form.

## Known issues

- `src/app/(dashboard)/dashboard/staff/page.tsx` is a stray duplicate
  route from the old flat dashboard structure (should be deleted).
- Uncommitted deletion: `src/app/(dashboard)/admin/dashboard/page.tsx`
  from the last route move.
- Register form collects `phone` but it is not persisted (no `phone`
  field in `src/lib/auth.ts` yet).
- Backend `GET /services` is public (intended for browsing) and
  `POST /services` has no auth yet. It inserts whatever body it gets and
  `GET /services` returns every service, so the branch manager page
  currently shows every service (with a `createdByEmail` snapshot) until
  the backend enforces branch scoping with middleware.
- The server `.env` has no `STRIPE_WEBHOOK_SECRET` yet, so the webhook
  returns a clear 500 until it is added from `stripe listen`.
- `npm run lint` reports 2 pre-existing shadcn errors:
  `src/components/ui/carousel.tsx`, `src/hooks/use-mobile.ts`.
- The client repo still has no `.env.example`.

## Next recommended task

Service management: `PATCH /services/:id` and `DELETE /services/:id` on
the Express API (branch manager = own branch, admin = any) plus edit and
delete actions in the branch manager services table.
