# SC_20 - Verify the same product cannot be added twice through its inventory action

- **Scenario ID:** SC_20
- **Test Type:** Edge
- **Severity:** High
- **Test Case Description:** Verify the same product cannot be added twice through its inventory action

## Test Steps
1. 1. Log in as `standard_user`.
2. 2. Click Add to cart for Sauce Labs Backpack.
3. 3. Verify the action changes to Remove.
4. 4. Do not click another add action for the same item; inspect the cart.

- **Test Data:** Product: Sauce Labs Backpack
- **Expected Result:** The cart should contain only one instance of the product. The UI should not expose a second Add to cart action for the already-added item.
- **Actual Result:** Not Executed
- **Execution Status:** Not Executed
