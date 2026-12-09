# SC_02 - Verify login with an invalid username

- **Scenario ID:** SC_02
- **Test Type:** Negative
- **Severity:** High
- **Test Case Description:** Verify login with an invalid username

## Test Steps
1. 1. Open the application.
2. 2. Enter an unregistered username.
3. 3. Enter `secret_sauce`.
4. 4. Click Login.

- **Test Data:** Username: invalid_user; Password: secret_sauce
- **Expected Result:** Login should be rejected and a clear error message should be displayed. The Products page should not open.
- **Actual Result:** Not Executed
- **Execution Status:** Not Executed
