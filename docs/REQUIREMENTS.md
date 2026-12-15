# Requirements

## Problem
Students often track company details, applications and interview schedules in separate places. LaunchPad provides one personal workspace for these placement activities.

## Functional requirements
- A student can register and log in.
- A logged-in student can create, view, update and delete their own company records.
- A student can create, view, update and delete applications linked to their own companies.
- Application statuses: Applied, Assessment, Shortlisted, Interview, Selected and Rejected.
- A student can schedule interviews linked to their own applications and update interview outcomes.
- Dashboard shows company count, application count, status counts and upcoming interviews.
- Analytics displays the application pipeline by status.
- A student can log out.

## Non-functional requirements
- Passwords are hashed before storage.
- Protected API endpoints require a valid JWT.
- User-owned records are scoped to the authenticated user.
- Required fields are validated by frontend and/or backend.
- UI supports desktop and smaller mobile widths.

## Out of scope
Email verification, password reset, admin portal, AI assistant, automated email/push notifications, file upload, calendar integration and production deployment.
