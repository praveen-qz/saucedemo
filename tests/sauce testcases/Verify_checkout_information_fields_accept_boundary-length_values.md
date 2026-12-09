# SC_34 - Verify checkout information fields accept boundary-length values

- **Scenario ID:** SC_34
- **Test Type:** Edge
- **Severity:** Medium
- **Test Case Description:** Verify checkout information fields accept boundary-length values

## Test Steps
1. 1. Log in as `standard_user`.
2. 2. Add a product and open Checkout.
3. 3. Enter very short valid values in First Name, Last Name, and Postal Code.
4. 4. Continue and record the result.

- **Test Data:** First Name: A; Last Name: B; Postal Code: 1
- **Expected Result:** The application should handle the entered boundary values consistently without crashing. Record whether the values are accepted or rejected and any validation shown.
- **Actual Result:** Not Executed
- **Execution Status:** Not Executed
