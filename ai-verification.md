# AI Verification — Day 19

## Purpose

AI was used during Day 19 to help review code, identify possible issues, and assist with debugging. The suggested changes were not accepted blindly. Each suggestion was checked against the actual project code, test results, and Supabase configuration.

## AI Verification Checklist

### 1. Check that the issue is real

I compared AI suggestions with the actual code and terminal errors before making changes.

For example, the timesheet test initially failed with:

```text
400 Bad Request
```

The response showed a Supabase Row Level Security error. This confirmed that the problem was related to the database configuration rather than the Jest assertion itself.

### 2. Check for invented problems

I checked AI suggestions against the actual project files and test output.

Changes were made only when the issue could be reproduced or confirmed using the project.

### 3. Understand the suggested fix

Before applying changes, I checked how the change affected:

* Express routes
* Authentication
* Supabase
* Row Level Security
* Environment variables
* Jest tests

### 4. Test the changes

After applying fixes, I ran:

```bash
npm test
```

The final result was:

```text
PASS  tests/timesheets.test.js

Test Suites: 1 passed, 1 total
Tests:       3 passed, 3 total
```

### 5. Verify security

The Supabase server-side key is stored in `.env` and is excluded from Git using `.gitignore`.

The `.gitignore` contains:

```text
node_modules
.env
```

The secret key was not added to the Git commit.

## AI-Generated Code Verification

The timesheet test code was reviewed to make sure:

* Authentication was actually tested.
* Missing required fields were tested.
* Successful timesheet creation was tested.
* Request field names matched the API.
* The expected HTTP status codes were correct.
* The test used the correct JWT configuration.
* The database response was checked.

## Issues Found During Verification

During debugging, the timesheet test initially failed because of Supabase configuration and Row Level Security issues.

The Supabase server-side API key configuration was also checked. An invalid placeholder key caused an `Invalid API key` error. After configuring the correct server-side key, the timesheet creation test passed.

## Final Verification

The final code was tested instead of being trusted solely because AI suggested the change.

Final verification:

* [x] AI suggestions checked against the actual code
* [x] Problems reproduced or confirmed
* [x] Changes understood before applying
* [x] Tests run after changes
* [x] Supabase configuration verified
* [x] RLS behavior verified
* [x] Secrets kept out of Git
* [x] All tests passing

## Conclusion

AI was used as a development and debugging assistant, but the final decisions were verified using the actual source code, database configuration, terminal output, and automated tests.

**AI-generated changes were verified before being accepted.**
