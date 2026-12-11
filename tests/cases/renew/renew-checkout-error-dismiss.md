---
id: renew-checkout-error-dismiss
title: The checkout information error can be dismissed
persona: standard_user
preconditions:
  - 'Site is reachable at env: BASE_URL (https://www.saucedemo.com/)'
  - Fresh browser session with an empty cart
steps:
  - action: Open the login page at BASE_URL
    expected: The Username field, Password field and Login button are visible
  - action: 'Sign in with username "standard_user" and password "secret_sauce"'
    expected: 'The "Products" page is displayed at /inventory.html'
  - action: 'Click "Add to cart" on "Sauce Labs Onesie"'
    expected: 'The cart badge shows "1"'
  - action: Click the cart icon
    expected: 'The "Your Cart" page lists "Sauce Labs Onesie"'
  - action: 'Click "Checkout"'
    expected: 'The "Checkout: Your Information" page is displayed'
  - action: 'Click "Continue" with all fields empty'
    expected: An error message is shown
  - action: 'Click the error''s close (X) button'
    expected: 'The error message disappears and the form stays on "Checkout: Your Information"'
tags:
  - regression
  - checkout
  - web
target: web
priority: p3
---
