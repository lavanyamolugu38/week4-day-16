# AI Prompt Log — Day 19

## Purpose

This log records how AI was used during the Day 19 testing, debugging, code review, and verification process.

## Prompt 1 — Code Review

### Prompt

> Review this function for problems: [paste a function]. Point out naming, edge cases, and anything unsafe. Do not rewrite it yet.

### Purpose

To identify possible issues in the existing code before making changes.

### Verification

The suggestions were compared with the actual project code and test behavior. Only issues that could be confirmed were considered for fixing.

## Prompt 2 — Improved Code Review

### Prompt

> Review this function and list concrete issues only (naming, missing edge cases, error handling, security). For each, explain WHY it matters in one line. Do NOT rewrite the function yet — I want to decide. Here it is: [paste function].

### Purpose

To get focused feedback without allowing AI to unnecessarily rewrite working code.

### Verification

Each suggested issue was checked against the actual implementation before making any changes.

## Prompt 3 — Timesheet Test Debugging

### Purpose

AI assistance was used to investigate why the successful timesheet test was returning HTTP 400 instead of HTTP 200.

### Verification

The actual Jest output and Supabase error response were checked.

The important error was:

```text
new row violates row-level security policy for table "timesheet_entries"
```

The issue was investigated through the Supabase configuration, RLS policy, and API key configuration.

## Prompt 4 — Final Verification

### Purpose

AI was used to verify that the tests, documentation, security configuration, and Day 19 requirements were complete.

### Verification

The final result was checked against the actual repository files and test output rather than relying only on AI's response.

## Final Result

AI was used as an assistant for review and debugging, but all important suggestions were verified against the actual project.

Final test result:

```text
Test Suites: 1 passed, 1 total
Tests:       3 passed, 3 total
```


