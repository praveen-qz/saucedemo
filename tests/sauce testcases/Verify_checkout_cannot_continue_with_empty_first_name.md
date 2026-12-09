# SC_27 - Verify checkout cannot continue with empty first name

- **Scenario ID:** SC_27
- **Test Type:** Negative
- **Severity:** High
- **Test Case Description:** Verify checkout cannot continue with empty first name

## Test Steps
1. 1. Log in as `standard_user`.
2. 2. Add a product and open the cart.
3. 3. Click Checkout.
4. 4. Leave First Name empty; enter valid last name and postal code.
5. 5. Click Continue.

- **Test Data:** First Name: blank; Last Name: Test; Postal Code: 500001
- **Expected Result:** Checkout should remain on the information page and show a required first-name validation message.
- **Actual Result:** Not Executed
- **Execution Status:** Not Executed
