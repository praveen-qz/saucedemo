# SC_46 - Verify error user behavior on inventory page

- **Scenario ID:** SC_46
- **Test Type:** Negative
- **Severity:** High
- **Test Case Description:** Verify error user behavior on inventory page

## Test Steps
1. 1. Open the application.
2. 2. Log in using `error_user` and `secret_sauce`.
3. 3. Try adding a product and opening its details.
4. 4. Compare displayed behavior with standard_user.

- **Test Data:** Username: error_user; Password: secret_sauce
- **Expected Result:** The application should remain stable. Record incorrect product behavior or inconsistent UI as defects; compare against the standard-user baseline.
- **Actual Result:** Not Executed
- **Execution Status:** Not Executed
