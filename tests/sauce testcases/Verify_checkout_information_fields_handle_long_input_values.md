# SC_35 - Verify checkout information fields handle long input values

- **Scenario ID:** SC_35
- **Test Type:** Boundary
- **Severity:** Medium
- **Test Case Description:** Verify checkout information fields handle long input values

## Test Steps
1. 1. Log in as `standard_user`.
2. 2. Add a product and open Checkout.
3. 3. Enter long strings in First Name, Last Name, and Postal Code.
4. 4. Click Continue.

- **Test Data:** First Name: 200-character string; Last Name: 200-character string; Postal Code: 200-character string
- **Expected Result:** The application should enforce its input limits or validate the values safely without layout breakage or application failure. Record the actual behavior.
- **Actual Result:** Not Executed
- **Execution Status:** Not Executed
