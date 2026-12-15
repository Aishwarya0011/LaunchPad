# Database design

## User
- `_id`: MongoDB ObjectId
- `name`: string
- `email`: unique lowercase string
- `password`: bcrypt hash
- timestamps

## Company
- `_id`
- `owner`: reference to User
- `name`, `website`, `location`, `industry`, `description`
- timestamps

## Application
- `_id`
- `owner`: reference to User
- `company`: reference to Company
- `role`: string
- `status`: enum
- `appliedDate`: date
- `notes`: string
- timestamps

## Interview
- `_id`
- `owner`: reference to User
- `application`: reference to Application
- `companyName`, `role`: snapshot strings for display
- `date`: date/time
- `round`: string
- `result`: Upcoming, Pending, Passed or Failed
- `notes`: string
- timestamps

## Relationships
- One user can own many companies.
- One user can own many applications.
- One company can be referenced by many applications.
- One application can have many interviews.

The `owner` field is used for access control. An API request cannot access another user's records simply by guessing a document ID.
