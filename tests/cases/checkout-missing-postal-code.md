---
id: checkout-missing-postal-code
title: Checkout requires a Zip/Postal Code
persona: standard_user
preconditions:
  - 'Site is reachable at env: BASE_URL (https://www.saucedemo.com/)'
  - Fresh browser session with an empty cart
steps:
  - action: Open the login page at BASE_URL
    expected: The Username field, Password field and Login button are visible
  - action: 'Sign in with username "standard_user" and password "secret_sauce"'
    expected: 'The "Products" page is displayed at /inventory.html'
  - action: 'Click "Add to cart" on "Sauce Labs Backpack"'
    expected: 'The cart badge shows "1"'
  - action: Click the cart icon
    expected: 'The "Your Cart" page lists "Sauce Labs Backpack"'
  - action: 'Click "Checkout"'
    expected: 'The "Checkout: Your Information" page is displayed'
  - action: 'Enter First Name "Test" and Last Name "User", leave Zip/Postal Code empty and click "Continue"'
    expected: 'The error "Error: Postal Code is required" is shown and the page stays on "Checkout: Your Information"'
tags:
  - regression
  - checkout
  - negative
  - web
target: web
priority: p1
---
