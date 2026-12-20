# 🚗 Car Wash System — Client

A modern, responsive car wash booking platform built with **Next.js, TypeScript, Tailwind CSS, and Better Auth**. Customers can explore car wash services, book appointments, make secure online payments, and manage their bookings through dedicated dashboards.

> This repository contains the **frontend application**. The backend API is maintained separately in the [Car Wash System Server](https://github.com/riaduldev/car-wash-system-server) repository.

---

## 📌 Table of Contents

- [Project Overview](#-project-overview)
- [Live Demo](#-live-demo)
- [Key Features](#-key-features)
- [User Roles](#-user-roles--permissions)
- [Screenshots](#-screenshots)
- [Technology Stack](#-technology-stack)
- [Installation & Setup](#-installation--setup)
- [Environment Variables](#-environment-variables)
- [Project Structure](#-project-structure)
- [API Integration](#-api-integration)
- [Authentication & Security](#-authentication--security)
- [Database Structure](#-database-structure)
- [Available Scripts](#-available-scripts)
- [Future Improvements](#-future-improvements)
- [License](#-license)
- [Author](#-author)

---

## 📖 Project Overview

Car Wash System is a full-stack web application designed to simplify car wash service discovery, booking, and payment management.

The platform provides three dedicated user roles with separate dashboards and role-based permissions.

The frontend uses **Better Auth** for authentication and session management, while JWT access tokens are used to securely communicate with the Express.js backend.

### Project Highlights

- Service discovery with branch-based filtering.
- Online booking and Stripe Checkout integration.
- Role-based dashboards and access control.
- Dedicated management interfaces for customers, branch managers, and administrators.
- Responsive user interface for desktop, tablet, and mobile devices.

---

## 🌐 Live Demo & Repositories

| Resource | Link |
|---|---|
| Live Website | [Car Wash System](https://car-wash-system-client.vercel.app) |
| Client Repository | [GitHub](https://github.com/riaduldev/car-wash-system-client) |
| Server Repository | [GitHub](https://github.com/riaduldev/car-wash-system-server) |

---

## 🔐 Demo Login Credentials

You can use the following demo accounts to explore the platform with different role-based permissions.

### 👑 Admin
- **Email:** sylijicy@mailinator.com
- **Password:** `Pa$$w0rd!`

### 🏢 Branch Manager
- **Email:** synowijok@mailinator.com
- **Password:** `Pa$$w0rd!`

### 👤 User
- **Email:** qorozobol@mailinator.com
- **Password:** `Pa$$w0rd!`

## ✨ Key Features

### 🌍 Public Website
- Modern homepage with hero, features, featured services, branches, and CTA sections.
- Browse available car wash services.
- Filter services by branch.
- View detailed service information.
- Compare multiple services side by side.
- About page and responsive navigation.
- Custom 404 page.

### 🔐 Authentication
- Email and password registration.
- Secure login and logout.
- Google OAuth authentication.
- Session management with Better Auth.
- Dynamic account menu based on authentication status.

### 📅 Booking & Payment
- Service-specific booking pages.
- Display selected service and customer information.
- Stripe Checkout integration.
- Booking success and cancellation pages.
- Backend booking status synchronization after payment.

### 📊 Role-Based Dashboard
- Dedicated dashboards for each user role.
- Dashboard access protection.
- Role-specific navigation and permissions.
- Booking and service management.
- Overview and reporting interfaces.

### 👤 Profile Management
- View profile information.
- Update name and profile image URL.
- Update email address.
- Change password.
- View assigned role and branch information.

---

## 👥 User Roles & Permissions

| Role | Permissions |
|---|---|
| Customer (`user`) | Browse services, create bookings, make payments, view personal bookings, manage profile. |
| Branch Manager (`branchManager`) | Manage branch services, view branch bookings, access reports, manage profile. |
| Admin (`admin`) | Manage users, update roles and branches, manage services, view bookings, branches, reports, and settings. |

---

## 🛠️ Technology Stack

### Frontend
- **Next.js 16** – React framework with App Router.
- **React 19** – UI library.
- **TypeScript** – Type safety.
- **Tailwind CSS v4** – Styling.
- **shadcn/ui & Base UI** – UI components.
- **Lucide React** – Icons.

### Authentication & Database
- **Better Auth** – Authentication and session management.
- **MongoDB** – Database.
- **JWT** – Secure backend API authentication.

### Payment Integration
- **Stripe Checkout** – Online payment processing.

### Development Tools
- ESLint
- npm
- Git & GitHub
- Vercel

---

## ⚙️ Installation & Setup

### Prerequisites

Make sure you have the following installed:

- Node.js 20+
- npm
- MongoDB database
- Git
- Google OAuth credentials (for Google sign-in)
- Running Car Wash System backend server

### 1. Clone the Repository

```bash
git clone https://github.com/riaduldev/car-wash-system-client.git

cd car-wash-system-client
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Configure Environment Variables

Create a `.env` file in the project root.

You can use `.env.example` as a reference.

```bash
cp .env.example .env
```

Add the required environment variables.

See the [Environment Variables](#-environment-variables) section.

### 4. Start Development Server

```bash
npm run dev
```

Open your browser:

```text
http://localhost:3000
```

### 5. Build for Production

```bash
npm run build
```

Start the production server:

```bash
npm run start
```

---

## 🔑 Environment Variables

Create a `.env` file with the following configuration:

```env
# Better Auth
BETTER_AUTH_SECRET=your_better_auth_secret
BETTER_AUTH_URL=http://localhost:3000

# MongoDB
MONGO_DB_URI=your_mongodb_connection_string

# Google OAuth
GOOGLE_CLIENT_ID=your_google_client_id
GOOGLE_CLIENT_SECRET=your_google_client_secret

# Backend API
NEXT_PUBLIC_API_URL=http://localhost:5000
```

### Variable Description

| Variable | Description |
|---|---|
| `BETTER_AUTH_SECRET` | Secret key used by Better Auth. |
| `BETTER_AUTH_URL` | Base URL of the frontend application. |
| `MONGO_DB_URI` | MongoDB connection string. |
| `GOOGLE_CLIENT_ID` | Google OAuth client ID. |
| `GOOGLE_CLIENT_SECRET` | Google OAuth client secret. |
| `NEXT_PUBLIC_API_URL` | Express backend API base URL. |

> **Security:** Never commit your actual `.env` file or expose secret keys in public repositories.

---

## 📁 Project Structure

```text
car-wash-system-client/
│
├── public/
│   ├── images/
│   └── screenshots/
│
├── src/
│   ├── app/
│   │   ├── (auth)/
│   │   ├── (dashboard)/
│   │   │   └── dashboard/
│   │   │       ├── admin/
│   │   │       ├── branchManager/
│   │   │       └── user/
│   │   │
│   │   ├── (root)/
│   │   └── api/
│   │       └── auth/
│   │
│   ├── components/
│   │   ├── auth/
│   │   ├── dashboard/
│   │   ├── home/
│   │   ├── services/
│   │   └── ui/
│   │
│   └── lib/
│       ├── actions/
│       ├── api/
│       ├── auth.ts
│       ├── auth-client.ts
│       ├── dashboard-navigation.ts
│       ├── dashboard-session.ts
│       └── roles.ts
│
├── .env.example
├── package.json
├── tsconfig.json
└── README.md
```

---

## 🔗 API Integration

The frontend communicates with the Express.js backend for application data and business operations.

### Authentication Endpoint

| Method | Endpoint | Description |
|---|---|---|
| GET/POST | `/api/auth/*` | Better Auth authentication handler. |

### Backend API Endpoints

| Method | Endpoint | Authentication | Description |
|---|---|---|---|
| GET | `/services` | Public | Retrieve services. |
| POST | `/services` | JWT + Role | Create a service. |
| DELETE | `/services/:id` | JWT + Role | Delete a service. |
| POST | `/payments/create-checkout-session` | JWT | Create Stripe checkout session. |
| POST | `/payments/verify-session` | JWT | Verify payment session. |
| POST | `/payments/cancel-session` | JWT | Cancel booking/payment session. |
| GET | `/bookings` | JWT | Retrieve bookings. |
| GET | `/users` | Admin | Retrieve users. |
| PATCH | `/users/:id/role` | Admin | Update user role and branch. |

For complete backend documentation, visit the [Server Repository](https://github.com/riaduldev/car-wash-system-server).

---

## 🔒 Authentication & Security

- Better Auth handles user registration, login, and session management.
- Supports email/password and Google OAuth authentication.
- JWT tokens authenticate protected backend API requests.
- Express middleware verifies JWT signatures.
- Role-based authorization protects restricted operations.
- Server-side dashboard guards prevent unauthorized dashboard access.
- User roles and branch fields are configured as server-controlled fields.
- Environment variables protect sensitive credentials.

---

## 🗄️ Database Structure

The application uses MongoDB with the database name:

```text
car-wash-system
```

### Better Auth Collections

| Collection | Purpose |
|---|---|
| `user` | User information, roles, and branch assignments. |
| `session` | User session management. |
| `account` | Authentication provider accounts. |
| `verification` | Verification-related records. |

### Application Collections

| Collection | Purpose |
|---|---|
| `services` | Car wash service information. |
| `bookings` | Customer booking and payment information. |

Application data is accessed through the backend API.

---

## 📜 Available Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start development server. |
| `npm run build` | Build production application. |
| `npm run start` | Start production server. |
| `npm run lint` | Run ESLint. |

---

## 🚀 Future Improvements

- Add service editing functionality.
- Improve service and booking search and filtering.
- Implement pagination for large datasets.
- Add automated unit and integration tests.
- Improve reporting and analytics.
- Expand profile management functionality.

---

## 📄 License

No license file is currently included in this repository.

---

## 👨‍💻 Author

**Riadul Islam**

- GitHub: [@riaduldev](https://github.com/riaduldev)
- LinkedIn: [riaduldev](https://linkedin.com/in/riaduldev365)
- Portfolio: [riaduldev.vercel.app](https://riaduldev.vercel.app)

---

<p align="center">
  Built with ❤️ by <a href="https://github.com/riaduldev">Riadul Islam</a>
</p>
