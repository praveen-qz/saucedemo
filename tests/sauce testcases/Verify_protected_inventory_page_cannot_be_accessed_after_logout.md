# SC_38 - Verify protected inventory page cannot be accessed after logout

- **Scenario ID:** SC_38
- **Test Type:** Negative
- **Severity:** High
- **Test Case Description:** Verify protected inventory page cannot be accessed after logout

## Test Steps
1. 1. Log in as `standard_user`.
2. 2. Copy the inventory page URL.
3. 3. Log out.
4. 4. Paste the inventory URL into the browser and navigate.

- **Test Data:** Protected page: /inventory.html
- **Expected Result:** The application should prevent access to protected inventory content and redirect the user to login or show an access restriction.
- **Actual Result:** Not Executed
- **Execution Status:** Not Executed
