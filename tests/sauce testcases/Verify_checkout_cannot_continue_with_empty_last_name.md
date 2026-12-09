# SC_28 - Verify checkout cannot continue with empty last name

- **Scenario ID:** SC_28
- **Test Type:** Negative
- **Severity:** High
- **Test Case Description:** Verify checkout cannot continue with empty last name

## Test Steps
1. 1. Log in as `standard_user`.
2. 2. Add a product and open the cart.
3. 3. Click Checkout.
4. 4. Enter first name and postal code; leave Last Name empty.
5. 5. Click Continue.

- **Test Data:** First Name: Test; Last Name: blank; Postal Code: 500001
- **Expected Result:** Checkout should remain on the information page and show a required last-name validation message.
- **Actual Result:** Not Executed
- **Execution Status:** Not Executed
