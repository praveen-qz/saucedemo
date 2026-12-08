---
id: renew-checkout-overview-single-item-totals
title: The checkout overview shows correct totals for a single item
persona: standard_user
preconditions:
  - 'Site is reachable at env: BASE_URL (https://www.saucedemo.com/)'
  - Fresh browser session with an empty cart
steps:
  - action: Open the login page at BASE_URL
    expected: The Username field, Password field and Login button are visible
  - action: 'Sign in with username "standard_user" and password "secret_sauce"'
    expected: 'The "Products" page is displayed at /inventory.html'
  - action: 'Click "Add to cart" on "Sauce Labs Fleece Jacket"'
    expected: 'The cart badge shows "1"'
  - action: 'Click the cart icon, then click "Checkout"'
    expected: 'The "Checkout: Your Information" page is displayed'
  - action: 'Enter First Name "Test", Last Name "User", Zip/Postal Code "12345" and click "Continue"'
    expected: 'The "Checkout: Overview" page lists "Sauce Labs Fleece Jacket"'
  - action: Check the price summary
    expected: 'It shows "Item total: $49.99", "Tax: $4.00" and "Total: $53.99"'
tags:
  - regression
  - checkout
  - web
target: web
priority: p1
---
