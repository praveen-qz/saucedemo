---
id: checkout-required-fields
title: Checkout information requires first name, last name and postal code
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
  - action: 'Leave all fields empty and click "Continue"'
    expected: 'The error "Error: First Name is required" is visible'
  - action: 'Enter First Name "Test" and click "Continue"'
    expected: 'The error "Error: Last Name is required" is visible'
  - action: 'Enter Last Name "User" and click "Continue"'
    expected: 'The error "Error: Postal Code is required" is visible and the user stays on the "Checkout: Your Information" page'
tags:
  - regression
  - checkout
  - negative
  - web
target: web
priority: p1
---
