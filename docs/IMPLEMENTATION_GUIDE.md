# Implementation guide

## Start with the data flow
A page calls `api()` in `src/api.js`. The helper adds the saved JWT to the request. Express receives the request, and `protect` verifies the JWT. The route then uses a Mongoose model to access MongoDB. JSON comes back to React.

## Key concepts to understand
- React component: a function that returns UI.
- State (`useState`): values that cause the component to render again when changed.
- Effect (`useEffect`): runs work such as loading records after a page appears.
- Fetch: browser API for sending HTTP requests.
- Express route: maps an HTTP method and URL to backend logic.
- Middleware: function that runs before the final route handler.
- JWT: signed token used to identify a logged-in user.
- bcrypt: password hashing library; the original password is not stored.
- Mongoose schema/model: defines document shape and database operations.
- CRUD: create, read, update and delete.

## Suggested file reading order
1. `frontend/src/main.jsx`
2. `frontend/src/App.jsx`
3. `frontend/src/context/AuthContext.jsx`
4. `frontend/src/api.js`
5. `frontend/src/pages/Auth.jsx`
6. `backend/server.js`
7. `backend/middleware/auth.js`
8. `backend/routes/authRoutes.js`
9. `backend/models/User.js`
10. Company, application and interview routes/models
11. Dashboard and analytics pages

## Important implementation note
The package is a working starting MVP, not a substitute for understanding or validation. Install dependencies, start the services, test workflows, and be ready to explain each file. Fix any issue found in your local environment and update documentation to match the final code.
