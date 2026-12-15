# Testing report

Do not mark tests as passed until they have been executed on your machine.

| ID | Test | Expected result | Actual result |
|---|---|---|---|
| T01 | Register with valid details | Account created and dashboard opens | Not run |
| T02 | Register with existing email | Clear duplicate-email error | Not run |
| T03 | Register with password under 8 characters | Validation error | Not run |
| T04 | Log in with incorrect password | Login rejected | Not run |
| T05 | Open a protected page while logged out | Redirect to login | Not run |
| T06 | Add, edit and delete a company | List reflects each operation | Not run |
| T07 | Add an application for an owned company | Application appears in tracker | Not run |
| T08 | Filter applications by status | Only matching records appear | Not run |
| T09 | Schedule and update an interview | Interview appears with updated details | Not run |
| T10 | Dashboard and analytics | Counts match saved applications | Not run |
| T11 | Log out and revisit dashboard | Login required | Not run |
| T12 | Try accessing another user's record ID | Record is not returned or modified | Not run |

## How to run
Start MongoDB, backend and frontend. Execute each test manually and replace `Not run` with the observed result and any notes. Capture screenshots of key successful flows for the final submission.
