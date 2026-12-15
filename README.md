# LaunchPad – Smart Placement and Career Management Platform

A MERN-stack MVP for students to manage companies, job applications, interviews, and placement progress.

## Modules
1. Registration, login and logout
2. Dashboard
3. Company management (CRUD)
4. Job application tracker (CRUD and status filtering)
5. Interview management (CRUD)
6. Basic analytics

## Technology
- MongoDB + Mongoose
- Express + Node.js
- React + Vite
- Plain CSS
- JWT authentication and bcrypt password hashing
- Fetch API for frontend/backend communication

## Requirements
- Node.js 18 or later
- npm
- MongoDB running locally, or a MongoDB Atlas connection string

## Setup

### 1. Backend
```bash
cd backend
npm install
```
Copy `.env.example` to `.env` and set `MONGO_URI` and `JWT_SECRET`.
```bash
npm run dev
```
Backend runs at http://localhost:5000.

### 2. Frontend
Open a second terminal:
```bash
cd frontend
npm install
npm run dev
```
Frontend runs at the URL printed by Vite (normally http://localhost:5173).

## Important environment values
See `backend/.env.example`. Never commit `.env` or real secrets.

## Data model
- User: name, email, password hash
- Company: owner, name, website, location, industry, description
- Application: owner, company, role, status, applied date, notes
- Interview: owner, application, company name, role, date/time, round, result, notes

Every company, application and interview is associated with its owner. Backend routes check ownership before reading, updating or deleting records.

## API overview
All routes are prefixed with `/api`.
- `POST /auth/register`
- `POST /auth/login`
- `GET /auth/me`
- `GET|POST /companies`
- `GET|PUT|DELETE /companies/:id`
- `GET|POST /applications`
- `GET|PUT|DELETE /applications/:id`
- `GET|POST /interviews`
- `GET|PUT|DELETE /interviews/:id`
- `GET /dashboard/summary`

Protected endpoints require `Authorization: Bearer <token>`.

## Current scope and limitations
This is a functional learning MVP, not a production-hardened placement system. It does not include email verification, password reset, role-based admin access, calendar sync, file uploads, deployment configuration, AI features, or push/email notifications. Analytics are based on the signed-in user's own application records.

## Testing
Use the app manually after starting MongoDB, backend and frontend. Add a company, add an application, schedule an interview, and confirm dashboard counts update. Also test invalid login, required fields, edit and delete operations, and logging out. Record actual results in `docs/TESTING_REPORT.md`; do not mark a test passed until you run it.

## Documentation
See the `docs/` directory for requirements, architecture, database design, API details, test plan, AI usage and implementation guide.
