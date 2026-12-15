# Architecture

## Request flow
1. React page collects user input.
2. `api.js` sends an HTTP request using `fetch`.
3. Express receives the request at an `/api` route.
4. Protected routes run JWT middleware to identify the signed-in user.
5. A route validates input and uses a Mongoose model to read/write MongoDB.
6. Express returns JSON.
7. React updates the page with the returned data.

## Layers
- `frontend/src/pages`: page-level UI and interactions.
- `frontend/src/components`: reusable layout, fields, modal and route guard.
- `frontend/src/context/AuthContext.jsx`: current user and authentication actions.
- `frontend/src/api.js`: shared fetch wrapper and token header.
- `backend/routes`: HTTP endpoints and request handling.
- `backend/models`: MongoDB document schemas.
- `backend/middleware/auth.js`: JWT verification.
- `backend/config/db.js`: MongoDB connection.

## Security basics
Passwords are hashed using bcryptjs. The backend signs a JWT after successful authentication. The frontend stores the token in localStorage and sends it as a Bearer token. The backend filters records by `owner` on each protected data operation.

For production, consider httpOnly secure cookies, rate limiting, stricter CORS, input sanitization, audit logging, HTTPS, secret management and security review.
