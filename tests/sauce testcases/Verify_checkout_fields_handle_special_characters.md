# SC_36 - Verify checkout fields handle special characters

- **Scenario ID:** SC_36
- **Test Type:** Negative
- **Severity:** Medium
- **Test Case Description:** Verify checkout fields handle special characters

## Test Steps
1. 1. Log in as `standard_user`.
2. 2. Add a product and open Checkout.
3. 3. Enter special characters in the customer fields.
4. 4. Click Continue.

- **Test Data:** First Name: `!@#$`; Last Name: `<>{}`; Postal Code: `@@@`
- **Expected Result:** The application should safely handle special characters and should not crash or render injected content. Record whether the form accepts or rejects the values.
- **Actual Result:** Not Executed
- **Execution Status:** Not Executed
