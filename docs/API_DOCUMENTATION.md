# API documentation

Base URL: `http://localhost:5000/api`

## Authentication
- `POST /auth/register` – body: `{ name, email, password }`
- `POST /auth/login` – body: `{ email, password }`
- `GET /auth/me` – protected; returns current user

## Companies (protected)
- `GET /companies`
- `POST /companies` – body: `{ name, website, location, industry, description }`
- `GET /companies/:id`
- `PUT /companies/:id`
- `DELETE /companies/:id`

## Applications (protected)
- `GET /applications` – optional query `?status=Applied`
- `POST /applications` – body: `{ company, role, status, appliedDate, notes }`
- `PUT /applications/:id`
- `DELETE /applications/:id`

## Interviews (protected)
- `GET /interviews`
- `POST /interviews` – body: `{ application, date, round, result, notes }`
- `PUT /interviews/:id` – updates date, round, result or notes
- `DELETE /interviews/:id`

## Dashboard (protected)
- `GET /dashboard/summary` – counts and upcoming interviews

Protected routes require header: `Authorization: Bearer <JWT>`.
