# Task Management System

A full-stack task management application built with React, Node.js, Express, and MongoDB. Users can create, manage, and track tasks with authentication and a responsive interface.

## Technologies

**Frontend:** React 18, TypeScript, Vite, Tailwind CSS, React Router, React Query, React Hook Form, Radix UI, Lucide React, Zod, Axios

**Backend:** Node.js, Express 5, MongoDB with Mongoose, JWT, Passport.js, bcryptjs, Winston, Zod

**Development & Testing:** Vitest, Testing Library, ESLint, Prettier, Playwright, Docker & Docker Compose

---

## Project Structure

This project uses a **monorepo structure** with separate [frontend](frontend/) and [backend](backend/) folders. The backend is built for MongoDB with Mongoose, and the frontend is a React application with TypeScript.

### Frontend

- [src/components](frontend/src/components) – Reusable UI and feature-specific components
- [src/pages](frontend/src/pages) – Page-level components mapped to routes
- [src/services](frontend/src/services) – API calls to the backend
- [src/hooks](frontend/src/hooks) – Custom React hooks for state and logic
- [dist](frontend/dist) – Production build output

### Backend

- [src/models](backend/src/models) – Mongoose schemas for MongoDB
- [src/controllers](backend/src/controllers) – Request handlers connecting routes to services
- [src/routes](backend/src/routes) – API route definitions
- [src/services](backend/src/services) – Business logic separate from controllers
- [src/index.ts](backend/src/index.ts) – Application entry point
- [dist](backend/dist) – Compiled backend code

This structure keeps frontend and backend modular, scalable, and easy to navigate while focusing on the core parts developers need to work with.

---

## Setup

### Clone the repository

```bash
git clone https://github.com/0-kodiya-0/Task-Management.git
cd Task-Management
npm install
```

### Automated `.env` setup

The provided script **creates `.env` files** for frontend and backend:

```bash
chmod +x scripts/setup-project-env.sh
./scripts/setup-project-env.sh
```

- Backend `.env` is created based on [`backend/.env.example`](backend/.env.example)
- Frontend `.env` is created based on [`frontend/.env.example`](frontend/.env.example)

### Manual `.env` setup

1. Create `.env` files for frontend and backend manually, using the `.env.example` files as a reference.

2. Create the directory for MongoDB Memory Server:

```bash
mkdir -p backend/.temp/db
```

This ensures the in-memory MongoDB database has a folder to store temporary data.

---

## Running the Application

### Development Mode

Start frontend and backend concurrently:

```bash
npm run dev
```

- Frontend: [http://localhost:5173](http://localhost:5173)
- Backend API: [http://localhost:5000](http://localhost:5000)

Run services individually:

```bash
npm run dev:frontend  # Frontend only
npm run dev:backend   # Backend only
```

---

### After Build

Build both frontend and backend:

```bash
npm run build
```

Run the built apps:

```bash
npm run start
```

- Frontend: [http://localhost:5173](http://localhost:5173)
- Backend API: [http://localhost:5000](http://localhost:5000)

---

### Using Docker

Build and start both services:

```bash
docker-compose up --build
```

Run in the background:

```bash
docker-compose up -d --build
```

- Frontend: [http://localhost:8080](http://localhost:5173)
- Backend API: [http://localhost:5000](http://localhost:5000)

---

## Known Limitations

1. **Hosting**: The application is not currently hosted on any cloud platform.
2. **Token Blacklisting**: JWT tokens are not tracked server-side for revocation on logout.
3. **Email Notifications**: No email notification system for task reminders.
4. **Advanced Search**: Limited search and filtering capabilities.

---

## Assumptions

- Tasks can be **marked complete or incomplete at any time**, allowing users to toggle their status freely.
- Users are expected to manage their own tasks; no administrative restrictions are enforced.
- The application assumes a **single-user context per account**, and task changes are immediately reflected for that user.
