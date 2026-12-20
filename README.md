# Car Wash System — Client

A Next.js web application for a car wash booking system. This frontend provides the public website, authentication pages, role-based dashboards, and the Stripe checkout flow for the Car Wash System project.

> This repository contains the **client** (Next.js). The backend API lives in the companion server repository: [car-wash-system-server](https://github.com/riaduldev/car-wash-system-server).

## Project Overview

The Car Wash System supports three roles:

- **Customer (`user`)** — browses services, books a wash, pays online, and views their own bookings/profile.
- **Branch Manager (`branchManager`)** — manages services and views bookings/reports for their assigned branch.
- **Admin (`admin`)** — manages users, views services/branches/bookings/reports, and accesses admin settings.

The client uses **Better Auth** for authentication and session management, then sends a JWT access token to the Express backend for protected API requests.

## Live Demo & Repository Links

- **Client repository:** https://github.com/riaduldev/car-wash-system-client
- **Server repository:** https://github.com/riaduldev/car-wash-system-server
- **Live demo:** Not configured in this repository.

## Key Features

### Public Website
- Home page with hero, features, featured services, how-it-works, branches, and CTA sections.
- Services listing page with branch filtering (`/services?branch=...`).
- Service details page (`/services/[id]`).
- Compare services page (`/compare`) with side-by-side comparison.
- About page (`/about`).
- Responsive navbar/header and a custom 404 page.

### Authentication
- Email/password registration and login.
- Google sign-in.
- Session-aware account menu (login/register or profile/dashboard/sign out).
- Auth success toast flow after login/registration.

### Booking & Payment
- Booking page (`/booking/[id]`) showing service details and signed-in user details.
- Stripe Checkout redirect for payment.
- Booking success/cancel pages.
- Success/cancel pages sync booking status with the backend.

### Role-Based Dashboard
- Dashboard entry (`/dashboard`) redirects to the signed-in user's role dashboard.
- Server-side role guards for dashboard pages.
- **Customer dashboard:** overview, bookings, profile.
- **Branch manager dashboard:** overview, bookings, services (add/delete), reports, profile.
- **Admin dashboard:** overview, bookings, services (delete), users (role/branch update), branches, reports, settings, profile.

### Profile Management
- Profile summary (name, email, role, branch).
- Update name and profile image URL.
- Update email address.
- Change password.

## Technology Stack

### Frontend
- **Next.js 16** (App Router, Turbopack)
- **React 19**
- **TypeScript**
- **Tailwind CSS v4**
- **shadcn/ui** + **Base UI** components
- **Lucide React** icons

### Auth & Data
- **Better Auth** (email/password + Google, JWT plugin)
- **MongoDB** (Better Auth MongoDB adapter, same database used by the server)
- **Stripe Checkout** (via backend checkout session)

### Tooling
- ESLint
- TypeScript (`tsc --noEmit`)

## Screenshots

No screenshots are stored in this repository. You can run the project locally and capture screenshots from these pages:

- `/` (Home)
- `/services` (Services)
- `/compare` (Compare)
- `/booking/[id]` (Booking)
- `/dashboard/admin` (Admin dashboard, after admin login)

## Installation & Setup Instructions

### Prerequisites

- Node.js 20+ (recommended)
- npm
- MongoDB database (same database used by the server)
- Running Car Wash backend server (`car-wash-system-server`)
- Google OAuth credentials (for Google sign-in)
- Stripe test keys (configured in the backend for payment)

### 1. Clone the repository

```bash
git clone https://github.com/riaduldev/car-wash-system-client.git
cd car-wash-system-client
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure environment variables

Create a `.env` file in the project root. You can start from `.env.example`:

```bash
cp .env.example .env
```

Then fill in the real values (see [Environment Variables](#environment-variables-envexample)).

### 4. Run the development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### 5. Build for production

```bash
npm run build
npm run start
```

## Environment Variables (`.env.example`)

The client uses the following variables:

```env
# Better Auth
BETTER_AUTH_SECRET=your_better_auth_secret_here
BETTER_AUTH_URL=http://localhost:3000

# MongoDB (same database as the server)
MONGO_DB_URI=mongodb+srv://<user>:<password>@<cluster>/car-wash-system

# Google OAuth
GOOGLE_CLIENT_ID=your_google_client_id_here
GOOGLE_CLIENT_SECRET=your_google_client_secret_here

# Backend API URL
NEXT_PUBLIC_API_URL=http://localhost:5000
```

| Variable | Description |
|---|---|
| `BETTER_AUTH_SECRET` | Secret used by Better Auth. |
| `BETTER_AUTH_URL` | Base URL of the client app (Better Auth URL / JWKS issuer context). |
| `MONGO_DB_URI` | MongoDB connection string for the `car-wash-system` database. |
| `GOOGLE_CLIENT_ID` | Google OAuth client ID. |
| `GOOGLE_CLIENT_SECRET` | Google OAuth client secret. |
| `NEXT_PUBLIC_API_URL` | Backend API base URL (Express server). |

## Project Structure

```text
src/
├── app/
│   ├── (auth)/                 # Login/register pages
│   ├── (dashboard)/            # Role-based dashboard routes
│   │   └── dashboard/
│   │       ├── admin/          # Admin pages
│   │       ├── branchManager/  # Branch manager pages
│   │       └── user/           # Customer pages
│   ├── (root)/                 # Public pages (home, services, compare, about, booking)
│   └── api/auth/[...all]/      # Better Auth route handler
├── components/
│   ├── auth/                   # Auth forms/UI
│   ├── dashboard/              # Dashboard views (admin/branchManager/shared/profile)
│   ├── home/                   # Home page sections
│   ├── services/               # Public service components
│   └── ui/                     # Shared UI components
├── lib/
│   ├── actions/                # Server actions (mutations)
│   ├── api/                    # Backend API fetch helpers (GET/mutations helpers)
│   ├── auth.ts                 # Better Auth server config
│   ├── auth-client.ts          # Better Auth client
│   ├── dashboard-navigation.ts # Dashboard route/nav config
│   ├── dashboard-session.ts    # Server-side dashboard guards
│   └── roles.ts                # Role constants/helpers
```

## API Documentation (Client ↔ Server)

The client uses its own Better Auth endpoint and calls the Express backend for business data.

### Client Auth Endpoint (Next.js)

| Method | Endpoint | Description |
|---|---|---|
| `GET/POST` | `/api/auth/*` | Better Auth handler (`/api/auth/[...all]`) |

### Backend Endpoints Used by the Client

| Method | Endpoint | Auth | Used For |
|---|---|---|---|
| `GET` | `/services` | Public | Load services list/details (details are resolved from list) |
| `POST` | `/services` | JWT + role (`branchManager`, `admin`) | Create service |
| `DELETE` | `/services/:id` | JWT + role (`branchManager`, `admin`) | Delete service |
| `POST` | `/payments/create-checkout-session` | JWT | Start Stripe checkout and create pending booking |
| `POST` | `/payments/verify-session` | JWT | Verify Stripe session on success page |
| `POST` | `/payments/cancel-session` | JWT | Mark cancelled checkout session |
| `GET` | `/bookings` | JWT | Load role-scoped bookings |
| `GET` | `/users` | JWT + role (`admin`) | Load users list (admin dashboard) |
| `PATCH` | `/users/:id/role` | JWT + role (`admin`) | Update user role/branch |

> Note: The backend also exposes additional endpoints (for example Stripe webhook). See the server repository for full backend documentation.

## Authentication & Security

- **Better Auth** handles sign-up/sign-in/session management.
- Supported auth methods: **email/password** and **Google OAuth**.
- User roles are stored in the Better Auth `user` record (`user`, `branchManager`, `admin`).
- `role` and `branch` are configured as server-controlled fields (`input: false`) in Better Auth config.
- Dashboard pages use server-side guards (`requireDashboardUser` / `requireDashboardRole`).
- Protected backend requests include a JWT access token (`Authorization: Bearer <token>`).
- The client gets the token via Better Auth JWT client/plugin flow.
- Sensitive secrets are stored in `.env` (not committed). `.env.example` is provided.

## Database Structure

The project uses MongoDB database: `car-wash-system`.

### Better Auth Collections (managed by Better Auth)
- `user` (includes role/branch fields)
- `session`
- `account`
- `verification`

### Application Collections (used by backend)
- `services`
- `bookings`

> The client reads/writes application data through the backend API (except Better Auth's own adapter/route behavior).

## Available Scripts

```bash
npm run dev    # Start development server
npm run build  # Build for production
npm run start  # Start production server
npm run lint   # Run ESLint
```

## Future Improvements

- Add service edit/update UI (backend PATCH endpoint support).
- Add branch-scoped service filtering in backend/admin/manager views where needed.
- Add pagination/search for services, bookings, and users.
- Persist phone number during registration (field is currently not stored in Better Auth config).
- Add automated tests (unit/integration/e2e).
- Add screenshots and deployment URL documentation.

## License & Author

- **License:** No license file is currently included in this repository.
- **Author:** [riaduldev](https://github.com/riaduldev)
- **Project:** Car Wash System (Client) — with backend companion repo [car-wash-system-server](https://github.com/riaduldev/car-wash-system-server)
