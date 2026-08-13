# WorkHub — Day 19: Testing, Code Review & AI Verification

## Overview

Day 19 focuses on making the WorkHub capstone trustworthy and submission-ready by adding tests, reviewing the code, verifying AI-generated code, fixing issues, and cleaning up the project.

The main focus of this day was the Timesheet API and its critical paths.

## Learning Objectives

* Test critical application paths.
* Test authentication and validation.
* Test successful timesheet creation.
* Review code for naming, structure, duplication, and clarity.
* Verify AI-generated code before using it.
* Fix issues found during code review.
* Check that no secrets are committed to the repository.
* Prepare the project for final submission.

## Technologies Used

* Node.js
* Express.js
* Supabase
* PostgreSQL
* Jest
* Supertest
* JSON Web Token (JWT)
* dotenv

## Project Structure

```text
timesheet-api/
├── config/
│   └── supabase.js
├── middleware/
│   └── auth.js
├── routes/
│   └── timesheets.js
├── tests/
│   └── timesheets.test.js
├── .env
├── index.js
├── package.json
├── README.md
├── reflection.md
├── review-notes.md
└── ai-verification.md
```

## Timesheet API

### GET `/timesheets`

Returns the available timesheet entries.

### POST `/timesheets`

Creates a new timesheet entry.

Required fields:

```json
{
  "employee_id": 1,
  "project_id": 11,
  "task_id": 1,
  "hours": 2,
  "work_date": "2026-08-13"
}
```

Authentication is required for this endpoint.

### PUT `/timesheets/:id`

Updates an existing timesheet entry.

### DELETE `/timesheets/:id`

Deletes an existing timesheet entry.

## Authentication

The POST `/timesheets` endpoint requires a JWT authentication token.

The request uses:

```text
Authorization: Bearer <token>
```

A request without authentication returns:

```text
401 Unauthorized
```

## Validation

The API validates the required timesheet fields:

* `employee_id`
* `project_id`
* `task_id`
* `hours`
* `work_date`

If required fields are missing, the API returns:

```text
400 Bad Request
```

## Supabase Configuration

The application uses environment variables for Supabase and JWT configuration.

Example:

```text
SUPABASE_URL=your_supabase_project_url
SUPABASE_SERVICE_ROLE_KEY=your_server_side_key
JWT_SECRET=your_jwt_secret
```

Actual credentials must not be committed to Git.

The `.env` file should remain private.

## Row Level Security

Row Level Security (RLS) is enabled on the `timesheet_entries` table.

The required INSERT policy was verified during testing so that the API can create timesheet entries successfully.

## Testing

Tests were created using **Jest** and **Supertest**.

Run the test suite with:

```bash
npm test
```

### Tests Implemented

#### 1. Authentication Test

Verifies that `POST /timesheets` rejects a request without an authentication token.

Expected result:

```text
401
```

#### 2. Validation Test

Verifies that a timesheet with missing required fields is rejected.

Expected result:

```text
400
```

#### 3. Successful Time Log Test

Verifies that an authenticated user can successfully create a timesheet entry.

Expected result:

```text
200
```

## Final Test Result

```text
PASS  tests/timesheets.test.js

Test Suites: 1 passed, 1 total
Tests:       3 passed, 3 total
```

All tests passed successfully.

## Self Code Review

The code was reviewed for:

* Naming clarity
* API structure
* Validation
* Authentication
* Error handling
* Database interaction
* Duplicate or unnecessary code
* Environment variable usage
* Security issues

Issues found during the review were documented in:

```text
review-notes.md
```

## AI Verification

AI-generated suggestions were reviewed before applying them.

The verification process included:

* Checking whether suggested problems actually existed.
* Comparing suggested changes with the existing project code.
* Testing changes instead of blindly trusting them.
* Checking Supabase configuration and RLS behavior.
* Understanding each change before applying it.

The AI verification details are documented in:

```text
ai-verification.md
```

## Security Check

Sensitive credentials must not be committed to Git.

Before submission, check the repository for:

* Supabase keys
* JWT secrets
* Passwords
* API keys
* Other private credentials

Use environment variables for sensitive configuration.

## Day 19 Deliverables

* [x] Tests for timesheet validation
* [x] Authentication test
* [x] Successful time-log test
* [x] Full test suite passing
* [x] Self code review
* [x] Issues identified and fixed
* [x] AI-generated code verified
* [x] README updated
* [x] Reflection prepared

Additional submission files:

* `review-notes.md`
* `ai-verification.md`
* `reflection.md`
* Test screenshot
* AI prompt log
* Pull Request

## How to Run

Install dependencies:

```bash
npm install
```

Configure the required environment variables in `.env`.

Start the API:

```bash
npm start
```

Run the tests:

```bash
npm test
```

## Day 19 Status

The Timesheet API critical paths have been tested and verified.

**Final test status: 3/3 tests passing.**
