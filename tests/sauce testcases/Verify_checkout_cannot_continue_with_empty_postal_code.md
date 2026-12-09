# SC_29 - Verify checkout cannot continue with empty postal code

- **Scenario ID:** SC_29
- **Test Type:** Negative
- **Severity:** High
- **Test Case Description:** Verify checkout cannot continue with empty postal code

## Test Steps
1. 1. Log in as `standard_user`.
2. 2. Add a product and open the cart.
3. 3. Click Checkout.
4. 4. Enter first and last name; leave Postal Code empty.
5. 5. Click Continue.

- **Test Data:** First Name: Test; Last Name: User; Postal Code: blank
- **Expected Result:** Checkout should remain on the information page and show a required postal-code validation message.
- **Actual Result:** Not Executed
- **Execution Status:** Not Executed
