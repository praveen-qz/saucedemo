# SC_08 - Verify login with leading or trailing spaces in username

- **Scenario ID:** SC_08
- **Test Type:** Boundary
- **Severity:** Medium
- **Test Case Description:** Verify login with leading or trailing spaces in username

## Test Steps
1. 1. Open the application.
2. 2. Enter ` standard_user ` including spaces.
3. 3. Enter `secret_sauce`.
4. 4. Click Login.

- **Test Data:** Username: ` standard_user `; Password: secret_sauce
- **Expected Result:** The application should handle whitespace consistently: either trim it and authenticate or reject it with a clear error. Record the actual observed behavior.
- **Actual Result:** Not Executed
- **Execution Status:** Not Executed
