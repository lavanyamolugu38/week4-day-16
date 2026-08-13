# Review Notes — Day 19

## Purpose

I reviewed the WorkHub capstone code using the Day 19 self code review checklist. The review focused on naming, structure, duplication, clarity, validation, authentication, error handling, and security.

## Issues Found

### 1. Timesheet API Tests Were Missing

The Timesheet API did not initially have the required automated tests for its critical paths.

**Fix:**

Created:

```text
timesheet-api/tests/timesheets.test.js
```

The tests cover:

* Missing authentication
* Missing required fields
* Successful timesheet creation

### 2. Supabase Row Level Security Issue

The successful timesheet test initially failed because Supabase rejected the insert with a Row Level Security error.

**Fix:**

Checked the `timesheet_entries` RLS configuration and verified the INSERT policy required by the API.

### 3. Supabase API Key Configuration

During testing, an invalid Supabase server-side key caused an `Invalid API key` error.

**Fix:**

Verified the environment variable configuration and replaced the placeholder/incorrect key with the correct server-side Supabase key.

The secret remains in `.env` and is excluded from Git.

## Code Quality Review

The following areas were checked:

* Naming clarity
* Route organization
* Authentication handling
* Input validation
* Database interaction
* Error responses
* Environment variable usage
* Unnecessary or duplicated code
* Test readability

## Verification

After the fixes, the complete Timesheet API test suite was executed:

```bash
npm test
```

Final result:

```text
PASS  tests/timesheets.test.js

Test Suites: 1 passed, 1 total
Tests:       3 passed, 3 total
```

## Top Three Fixes

1. Added tests for the Timesheet API critical paths.
2. Fixed the Supabase RLS/API configuration so authenticated timesheet creation works.
3. Corrected the Supabase server-side API key configuration and verified that secrets were excluded from Git.

## Final Review Status

* [x] Critical paths tested
* [x] Authentication tested
* [x] Validation tested
* [x] Successful timesheet creation tested
* [x] Supabase configuration verified
* [x] RLS configuration verified
* [x] Secrets excluded from Git
* [x] All tests passing


