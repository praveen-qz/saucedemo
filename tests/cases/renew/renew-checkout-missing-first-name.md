---
id: renew-checkout-missing-first-name
title: Checkout requires a first name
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
  - action: 'Enter Last Name "User" and Zip/Postal Code "12345", leave First Name empty and click "Continue"'
    expected: 'The error "Error: First Name is required" is visible and the user stays on the information page'
tags:
  - regression
  - checkout
  - negative
  - web
target: web
priority: p1
---
